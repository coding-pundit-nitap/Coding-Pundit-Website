import { randomUUID } from 'node:crypto';
import { galleryListResponseSchema, PERMISSIONS } from '@pundit/contracts';
import { prisma } from '@pundit/db';
import type { FastifyInstance } from 'fastify';
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest';

import { buildApp } from '@/app';
import { createTestStudentDetails } from './helpers/registration';

describe('Gallery API', () => {
  let app: FastifyInstance;
  const password = 'StrongPassword123';
  const userIds: string[] = [];
  const roleIds: string[] = [];
  const photo = {
    title: 'Workshop',
    kind: 'photo',
    takenOn: '2026-09-08',
    imageUrl: 'https://example.com/workshop.jpg',
    description: 'Students at a workshop',
  };

  async function createMember(permissions: string[] = []) {
    const email = `gallery-${randomUUID()}@nitap.ac.in`;

    await app.inject({
      method: 'POST',
      url: '/api/v1/auth/register',
      payload: { email, password, fullName: 'Gallery Test User', ...createTestStudentDetails() },
    });

    const user = await prisma.user.update({ where: { email }, data: { status: 'ACTIVE' } });
    userIds.push(user.id);

    if (permissions.length > 0) {
      const role = await prisma.role.create({
        data: {
          slug: `gallery-${randomUUID()}`,
          name: 'Gallery Test Role',
          permissions: { create: permissions.map((permission) => ({ permission })) },
          users: { create: { userId: user.id } },
        },
      });
      roleIds.push(role.id);
    }

    const response = await app.inject({
      method: 'POST',
      url: '/api/v1/auth/login',
      payload: { email, password },
    });
    const cookie = [response.headers['set-cookie']]
      .flat()
      .find((value) => value?.startsWith('pundit_access='))
      ?.split(';')[0];

    if (!cookie) throw new Error('Access cookie missing');

    return { cookie, userId: user.id };
  }

  function createEvent(createdById: string) {
    return prisma.event.create({
      data: {
        title: 'Gallery Test Event',
        slug: `gallery-${randomUUID()}`,
        summary: 'Summary',
        description: 'Description',
        category: 'workshop',
        startsAt: new Date('2026-09-08T10:00:00.000Z'),
        location: 'Library',
        status: 'PUBLISHED',
        createdById,
      },
    });
  }

  function send(method: 'POST' | 'PATCH' | 'DELETE', url: string, cookie = '', payload?: object) {
    return app.inject({ method, url: `/api/v1${url}`, headers: { cookie }, payload });
  }

  beforeAll(async () => {
    app = await buildApp();
  });

  afterEach(async () => {
    await prisma.galleryPhoto.deleteMany({ where: { createdById: { in: userIds } } });
    await prisma.event.deleteMany({ where: { createdById: { in: userIds } } });
    await prisma.auditLog.deleteMany({ where: { actorId: { in: userIds } } });
    await prisma.user.deleteMany({ where: { id: { in: userIds } } });
    await prisma.role.deleteMany({ where: { id: { in: roleIds } } });
    userIds.length = 0;
    roleIds.length = 0;
  });

  afterAll(async () => {
    await app.close();
  });

  it('lists the photos of an event newest first, with pages', async () => {
    const editor = await createMember([PERMISSIONS.MEDIA_UPLOAD]);
    const event = await createEvent(editor.userId);
    await send('POST', '/gallery', editor.cookie, photo);

    for (const takenOn of ['2026-09-08', '2026-10-03', '2026-09-20']) {
      const response = await send('POST', '/gallery', editor.cookie, {
        ...photo,
        takenOn,
        eventId: event.id,
      });
      expect(response.statusCode).toBe(200);
    }

    const response = await app.inject({
      method: 'GET',
      url: `/api/v1/gallery?eventId=${event.id}&limit=2`,
    });
    const { data, meta } = galleryListResponseSchema.parse(response.json());

    expect(response.statusCode).toBe(200);
    expect(data.map(({ takenOn }) => takenOn)).toEqual(['2026-10-03', '2026-09-20']);
    expect(meta.pagination).toEqual({ page: 1, limit: 2, total: 3, totalPages: 2 });
  });

  it('adds, edits and removes a photo, and records each change', async () => {
    const editor = await createMember([PERMISSIONS.MEDIA_UPLOAD, PERMISSIONS.MEDIA_DELETE]);
    const created = await send('POST', '/gallery', editor.cookie, photo);
    const { id } = created.json().data;

    expect(created.json().data).toEqual({ ...photo, id, eventId: null });

    const updated = await send('PATCH', `/gallery/${id}`, editor.cookie, {
      title: 'New title',
      kind: 'poster',
    });
    expect(updated.json().data).toMatchObject({ ...photo, title: 'New title', kind: 'poster' });

    expect((await send('DELETE', `/gallery/${id}`, editor.cookie)).statusCode).toBe(200);
    const removed = await app.inject({ method: 'GET', url: `/api/v1/gallery/${id}` });
    expect(removed.statusCode).toBe(404);

    const logs = await prisma.auditLog.findMany({
      where: { actorId: editor.userId, targetId: id },
      orderBy: { createdAt: 'asc' },
    });
    expect(logs.map(({ action }) => action)).toEqual([
      'GALLERY_PHOTO_CREATED',
      'GALLERY_PHOTO_UPDATED',
      'GALLERY_PHOTO_DELETED',
    ]);
  });

  it('refuses changes from guests and members without permission', async () => {
    const editor = await createMember([PERMISSIONS.MEDIA_UPLOAD]);
    const member = await createMember();
    const { id } = (await send('POST', '/gallery', editor.cookie, photo)).json().data;

    for (const [cookie, statusCode] of [
      ['', 401],
      [member.cookie, 403],
    ] as const) {
      expect((await send('POST', '/gallery', cookie, photo)).statusCode).toBe(statusCode);
      expect((await send('PATCH', `/gallery/${id}`, cookie, { title: 'x' })).statusCode).toBe(
        statusCode,
      );
      expect((await send('DELETE', `/gallery/${id}`, cookie)).statusCode).toBe(statusCode);
    }

    expect((await send('DELETE', `/gallery/${id}`, editor.cookie)).statusCode).toBe(403);
    expect(await prisma.galleryPhoto.count({ where: { id } })).toBe(1);
  });

  it('refuses wrong input, an unknown photo and an unknown event', async () => {
    const editor = await createMember([PERMISSIONS.MEDIA_UPLOAD, PERMISSIONS.MEDIA_DELETE]);

    for (const change of [
      { title: ' ' },
      { kind: 'video' },
      { takenOn: '2026-02-30' },
      { imageUrl: 'javascript:alert(1)' },
      { description: '' },
    ]) {
      const response = await send('POST', '/gallery', editor.cookie, { ...photo, ...change });
      expect(response.statusCode).toBe(422);
    }

    const missingEvent = { ...photo, eventId: randomUUID() };
    const missingPhoto = `/gallery/${randomUUID()}`;

    expect((await send('POST', '/gallery', editor.cookie, missingEvent)).statusCode).toBe(404);
    expect((await send('PATCH', missingPhoto, editor.cookie, {})).statusCode).toBe(422);
    expect((await send('PATCH', missingPhoto, editor.cookie, { title: 'x' })).statusCode).toBe(404);
    expect((await send('DELETE', missingPhoto, editor.cookie)).statusCode).toBe(404);
  });
});
