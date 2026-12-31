import { randomUUID } from 'node:crypto';
import type { FastifyInstance } from 'fastify';
import { PERMISSIONS } from '@pundit/contracts';
import { prisma } from '@pundit/db';
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest';

import { buildApp } from '@/app';
import { createTestStudentDetails } from './helpers/registration';

describe('Event results and leaderboard API', () => {
  let app: FastifyInstance;
  const password = 'StrongPassword123';
  const userIds: string[] = [];
  const roleIds: string[] = [];
  const eventIds: string[] = [];

  async function createUser(isSuperAdmin = false) {
    const email = `event-results-${randomUUID()}@nitap.ac.in`;

    await app.inject({
      method: 'POST',
      url: '/api/v1/auth/register',
      payload: {
        email,
        password,
        fullName: 'Event Results Test User',
        ...createTestStudentDetails(),
      },
    });

    const user = await prisma.user.update({
      where: { email },
      data: { status: 'ACTIVE', isSuperAdmin },
    });
    userIds.push(user.id);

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

  async function createEvent(createdById: string, status: 'DRAFT' | 'PUBLISHED' = 'PUBLISHED') {
    const event = await prisma.event.create({
      data: {
        title: 'Test Contest',
        slug: `test-contest-${randomUUID()}`,
        summary: 'Contest summary',
        description: 'Contest description',
        category: 'competition',
        startsAt: new Date('2026-12-20T10:00:00.000Z'),
        location: 'NITAP',
        status,
        publishedAt: status === 'PUBLISHED' ? new Date() : null,
        createdById,
      },
    });
    eventIds.push(event.id);

    return event;
  }

  beforeAll(async () => {
    app = await buildApp();
  });

  afterEach(async () => {
    if (eventIds.length > 0) {
      await prisma.eventResult.deleteMany({ where: { eventId: { in: eventIds } } });
      await prisma.event.deleteMany({ where: { id: { in: eventIds } } });
      eventIds.length = 0;
    }

    if (userIds.length > 0) {
      await prisma.auditLog.deleteMany({ where: { actorId: { in: userIds } } });
      await prisma.user.deleteMany({ where: { id: { in: userIds } } });
      userIds.length = 0;
    }

    if (roleIds.length > 0) {
      await prisma.role.deleteMany({ where: { id: { in: roleIds } } });
      roleIds.length = 0;
    }
  });

  afterAll(async () => {
    await app.close();
  });

  it('returns an empty leaderboard when no published event results exist', async () => {
    const response = await app.inject({
      method: 'GET',
      url: '/api/v1/leaderboard',
    });

    expect(response.statusCode).toBe(200);
    expect(response.json().data).toEqual([]);
  });

  it('rejects unauthenticated result submission', async () => {
    const response = await app.inject({
      method: 'PUT',
      url: `/api/v1/events/${randomUUID()}/results`,
      payload: {
        results: [{ participantName: 'Alice', rollNumber: 'CS24B001', score: 100 }],
      },
    });

    expect(response.statusCode).toBe(401);
  });

  it('rejects result submission by a non-admin member without content:write', async () => {
    const member = await createUser(false);
    const event = await createEvent(member.userId);

    const response = await app.inject({
      method: 'PUT',
      url: `/api/v1/events/${event.id}/results`,
      headers: { cookie: member.cookie },
      payload: {
        results: [{ participantName: 'Alice', rollNumber: 'CS24B001', score: 100 }],
      },
    });

    expect(response.statusCode).toBe(403);
  });

  it('rejects invalid result payloads', async () => {
    const admin = await createUser(true);
    const event = await createEvent(admin.userId);

    const invalidRoll = await app.inject({
      method: 'PUT',
      url: `/api/v1/events/${event.id}/results`,
      headers: { cookie: admin.cookie },
      payload: {
        results: [{ participantName: 'Alice', rollNumber: 'BADROLL', score: 100 }],
      },
    });
    expect(invalidRoll.statusCode).toBe(422);

    const duplicateRoll = await app.inject({
      method: 'PUT',
      url: `/api/v1/events/${event.id}/results`,
      headers: { cookie: admin.cookie },
      payload: {
        results: [
          { participantName: 'Alice', rollNumber: 'cs24b001', score: 100 },
          { participantName: 'Alice', rollNumber: 'CS24B001', score: 90 },
        ],
      },
    });
    expect(duplicateRoll.statusCode).toBe(422);

    const negativeScore = await app.inject({
      method: 'PUT',
      url: `/api/v1/events/${event.id}/results`,
      headers: { cookie: admin.cookie },
      payload: {
        results: [{ participantName: 'Alice', rollNumber: 'CS24B001', score: -1 }],
      },
    });
    expect(negativeScore.statusCode).toBe(422);

    const overflowScore = await app.inject({
      method: 'PUT',
      url: `/api/v1/events/${event.id}/results`,
      headers: { cookie: admin.cookie },
      payload: {
        results: [{ participantName: 'Alice', rollNumber: 'CS24B001', score: 3_000_000_000 }],
      },
    });
    expect(overflowScore.statusCode).toBe(422);
  });

  it('allows content:write for unpublished events, but requires content:publish for published events', async () => {
    const writer = await createUser(false);
    const writerRole = await prisma.role.create({
      data: {
        slug: `writer-${randomUUID()}`,
        name: 'Writer',
        permissions: { create: { permission: PERMISSIONS.CONTENT_WRITE } },
        users: { create: { userId: writer.userId } },
      },
    });
    roleIds.push(writerRole.id);

    const draftEvent = await createEvent(writer.userId, 'DRAFT');
    const publishedEvent = await createEvent(writer.userId, 'PUBLISHED');

    const draftSubmit = await app.inject({
      method: 'PUT',
      url: `/api/v1/events/${draftEvent.id}/results`,
      headers: { cookie: writer.cookie },
      payload: {
        results: [{ participantName: 'Alice', rollNumber: 'cs24b001', score: 100 }],
      },
    });
    expect(draftSubmit.statusCode).toBe(200);
    expect(draftSubmit.json().data[0].rollNumber).toBe('CS24B001');

    const publishedRejected = await app.inject({
      method: 'PUT',
      url: `/api/v1/events/${publishedEvent.id}/results`,
      headers: { cookie: writer.cookie },
      payload: {
        results: [{ participantName: 'Alice', rollNumber: 'cs24b001', score: 100 }],
      },
    });
    expect(publishedRejected.statusCode).toBe(403);

    const publisher = await createUser(false);
    const publisherRole = await prisma.role.create({
      data: {
        slug: `publisher-${randomUUID()}`,
        name: 'Publisher',
        permissions: {
          create: [
            { permission: PERMISSIONS.CONTENT_WRITE },
            { permission: PERMISSIONS.CONTENT_PUBLISH },
          ],
        },
        users: { create: { userId: publisher.userId } },
      },
    });
    roleIds.push(publisherRole.id);

    const firstSubmit = await app.inject({
      method: 'PUT',
      url: `/api/v1/events/${publishedEvent.id}/results`,
      headers: { cookie: publisher.cookie },
      payload: {
        results: [
          { participantName: 'Alice', rollNumber: 'cs24b001', score: 100 },
          { participantName: 'Bob', rollNumber: 'EC24B002', score: 80 },
        ],
      },
    });

    expect(firstSubmit.statusCode).toBe(200);
    expect(firstSubmit.json().data).toHaveLength(2);
    expect(firstSubmit.json().data[0].rollNumber).toBe('CS24B001');

    const secondSubmit = await app.inject({
      method: 'PUT',
      url: `/api/v1/events/${publishedEvent.id}/results`,
      headers: { cookie: publisher.cookie },
      payload: {
        results: [{ participantName: 'Charlie', rollNumber: 'ME24B003', score: 120 }],
      },
    });

    expect(secondSubmit.statusCode).toBe(200);
    expect(secondSubmit.json().data).toHaveLength(1);
    expect(secondSubmit.json().data[0].rollNumber).toBe('ME24B003');

    const stored = await prisma.eventResult.findMany({ where: { eventId: publishedEvent.id } });
    expect(stored).toHaveLength(1);

    const auditLogs = await prisma.auditLog.findMany({
      where: {
        actorId: publisher.userId,
        action: 'EVENT_RESULTS_SUBMITTED',
        targetId: publishedEvent.id,
      },
    });
    expect(auditLogs).toHaveLength(2);
  });

  it('aggregates scores across published events, excludes drafts, normalizes roll numbers, and ranks ties equally', async () => {
    const admin = await createUser(true);
    const publishedOne = await createEvent(admin.userId, 'PUBLISHED');
    const publishedTwo = await createEvent(admin.userId, 'PUBLISHED');
    const draftEvent = await createEvent(admin.userId, 'DRAFT');

    await app.inject({
      method: 'PUT',
      url: `/api/v1/events/${publishedOne.id}/results`,
      headers: { cookie: admin.cookie },
      payload: {
        results: [
          { participantName: 'Alice', rollNumber: 'cs24b029', score: 100 },
          { participantName: 'Bob', rollNumber: 'EC24B010', score: 150 },
          { participantName: 'Charlie', rollNumber: 'ME24B005', score: 90 },
        ],
      },
    });

    await app.inject({
      method: 'PUT',
      url: `/api/v1/events/${publishedTwo.id}/results`,
      headers: { cookie: admin.cookie },
      payload: {
        results: [{ participantName: 'Alice', rollNumber: 'CS24B029', score: 50 }],
      },
    });

    await app.inject({
      method: 'PUT',
      url: `/api/v1/events/${draftEvent.id}/results`,
      headers: { cookie: admin.cookie },
      payload: {
        results: [
          { participantName: 'Charlie', rollNumber: 'ME24B005', score: 500 },
          { participantName: 'Draft Only', rollNumber: 'CS24B099', score: 999 },
        ],
      },
    });

    const leaderboardResponse = await app.inject({
      method: 'GET',
      url: '/api/v1/leaderboard',
    });

    expect(leaderboardResponse.statusCode).toBe(200);
    expect(leaderboardResponse.json().data).toEqual([
      {
        id: 'CS24B029',
        rank: 1,
        participantName: 'Alice',
        rollNumber: 'CS24B029',
        score: 150,
      },
      {
        id: 'EC24B010',
        rank: 1,
        participantName: 'Bob',
        rollNumber: 'EC24B010',
        score: 150,
      },
      {
        id: 'ME24B005',
        rank: 3,
        participantName: 'Charlie',
        rollNumber: 'ME24B005',
        score: 90,
      },
    ]);
  });
});
