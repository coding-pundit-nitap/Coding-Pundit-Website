import { randomUUID } from 'node:crypto';
import { PERMISSIONS } from '@pundit/contracts';
import { prisma } from '@pundit/db';
import type { FastifyInstance } from 'fastify';
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest';

import { buildApp } from '@/app';
import { createTestStudentDetails } from './helpers/registration';

describe('Site API', () => {
  let app: FastifyInstance;
  const password = 'StrongPassword123';
  const userIds: string[] = [];
  const roleIds: string[] = [];

  async function createMemberWith(permission: string) {
    const email = `site-${randomUUID()}@nitap.ac.in`;

    await app.inject({
      method: 'POST',
      url: '/api/v1/auth/register',
      payload: { email, password, fullName: 'Site Test User', ...createTestStudentDetails() },
    });

    const user = await prisma.user.update({ where: { email }, data: { status: 'ACTIVE' } });
    userIds.push(user.id);

    const role = await prisma.role.create({
      data: {
        slug: `site-${randomUUID()}`,
        name: 'Site Test Role',
        permissions: { create: { permission } },
        users: { create: { userId: user.id } },
      },
    });
    roleIds.push(role.id);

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

  function saveProjects(cookie: string, value: number) {
    return app.inject({
      method: 'PATCH',
      url: '/api/v1/site-settings/projects',
      headers: { cookie },
      payload: { value },
    });
  }

  beforeAll(async () => {
    app = await buildApp();
  });

  afterEach(async () => {
    await prisma.siteSetting.deleteMany({ where: { key: 'projects' } });
    await prisma.auditLog.deleteMany({ where: { actorId: { in: userIds } } });
    await prisma.user.deleteMany({ where: { id: { in: userIds } } });
    await prisma.role.deleteMany({ where: { id: { in: roleIds } } });
    userIds.length = 0;
    roleIds.length = 0;
  });

  afterAll(async () => {
    await app.close();
  });

  it('saves a setting, shows it publicly and records who changed it', async () => {
    const editor = await createMemberWith(PERMISSIONS.CONTENT_PUBLISH);

    expect((await saveProjects(editor.cookie, 7)).statusCode).toBe(200);

    const settings = await app.inject({ method: 'GET', url: '/api/v1/site-settings' });
    const stats = await app.inject({ method: 'GET', url: '/api/v1/stats' });

    expect(settings.json().data.projects).toBe(7);
    expect(stats.json().data.projects).toBe(7);
    expect(
      await prisma.auditLog.count({
        where: { actorId: editor.userId, action: 'site_setting.updated', targetId: 'projects' },
      }),
    ).toBe(1);
  });

  it('refuses a member who can write but not publish', async () => {
    const writer = await createMemberWith(PERMISSIONS.CONTENT_WRITE);

    expect((await saveProjects(writer.cookie, 7)).statusCode).toBe(403);
    expect(await prisma.siteSetting.count({ where: { key: 'projects' } })).toBe(0);
  });

  it('uses the default when a saved value is no longer valid', async () => {
    await prisma.siteSetting.create({ data: { key: 'projects', value: 'seven' } });

    const settings = await app.inject({ method: 'GET', url: '/api/v1/site-settings' });
    const stats = await app.inject({ method: 'GET', url: '/api/v1/stats' });

    expect(settings.statusCode).toBe(200);
    expect(settings.json().data.projects).toBe(0);
    expect(stats.statusCode).toBe(200);
  });
});
