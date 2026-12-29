import { randomUUID } from 'node:crypto';
import type { FastifyInstance } from 'fastify';
import { prisma } from '@pundit/db';
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest';

import { buildApp } from '@/app';
import { createTestStudentDetails } from './helpers/registration';

describe('Events API', () => {
  let app: FastifyInstance;
  const password = 'StrongPassword123';
  const userIds: string[] = [];
  const eventIds: string[] = [];

  async function createUser(isSuperAdmin = false) {
    const email = `events-${randomUUID()}@nitap.ac.in`;

    const registration = await app.inject({
      method: 'POST',
      url: '/api/v1/auth/register',
      payload: {
        email,
        password,
        fullName: 'Event Test User',
        ...createTestStudentDetails(),
      },
    });

    if (registration.statusCode !== 201) {
      throw new Error(
        `Could not register event test user (${registration.statusCode}): ${registration.body}`,
      );
    }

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

    if (response.statusCode !== 200) {
      throw new Error(`Could not login event test user (${response.statusCode}): ${response.body}`);
    }

    const cookieHeader = response.headers['set-cookie'];
    const cookies = Array.isArray(cookieHeader) ? cookieHeader : [cookieHeader];
    const cookie = cookies.find((value) => value?.startsWith('pundit_access='))?.split(';')[0];

    if (!cookie) throw new Error('Access cookie missing');

    return { cookie, userId: user.id };
  }

  function createEventPayload() {
    const startsAt = new Date(Date.now() + 60 * 60 * 1000);
    const endsAt = new Date(startsAt.getTime() + 2 * 60 * 60 * 1000);

    return {
      title: 'Test Coding Competition',
      slug: `test-competition-${randomUUID()}`,
      summary: 'A test coding competition.',
      description: 'An event created for Events API tests.',
      category: 'competition',
      difficulty: 'beginner',
      startsAt: startsAt.toISOString(),
      endsAt: endsAt.toISOString(),
      location: 'Online Platform',
      coverImageUrl: null,
      registrationUrl: null,
    };
  }

  async function createPublishedEvent(cookie: string) {
    const payload = createEventPayload();

    const createResponse = await app.inject({
      method: 'POST',
      url: '/api/v1/events',
      headers: { cookie },
      payload,
    });

    if (createResponse.statusCode !== 200) {
      throw new Error(
        `Could not create test event (${createResponse.statusCode}): ${createResponse.body}`,
      );
    }

    const eventId = createResponse.json().data.id as string;
    eventIds.push(eventId);

    const publishResponse = await app.inject({
      method: 'PATCH',
      url: `/api/v1/events/${eventId}`,
      headers: { cookie },
      payload: { status: 'PUBLISHED' },
    });

    if (publishResponse.statusCode !== 200) {
      throw new Error(
        `Could not publish test event (${publishResponse.statusCode}): ${publishResponse.body}`,
      );
    }

    return { eventId, payload };
  }

  beforeAll(async () => {
    app = await buildApp();
  });

  afterEach(async () => {
    if (eventIds.length > 0) {
      await prisma.eventRegistration.deleteMany({
        where: { eventId: { in: eventIds } },
      });

      await prisma.event.deleteMany({
        where: { id: { in: eventIds } },
      });
    }

    if (userIds.length > 0) {
      await prisma.auditLog.deleteMany({
        where: { actorId: { in: userIds } },
      });

      await prisma.user.deleteMany({
        where: { id: { in: userIds } },
      });
    }

    eventIds.length = 0;
    userIds.length = 0;
  });

  afterAll(async () => {
    await app.close();
  });

  it('allows public users to list published events', async () => {
    const response = await app.inject({
      method: 'GET',
      url: '/api/v1/events',
    });

    expect(response.statusCode).toBe(200);
    expect(response.json().data).toBeInstanceOf(Array);
    expect(response.json().meta.pagination).toBeDefined();
  });

  it('does not return unpublished events to public users', async () => {
    const admin = await createUser(true);

    const { eventId: publishedEventId } = await createPublishedEvent(admin.cookie);

    const draftResponse = await app.inject({
      method: 'POST',
      url: '/api/v1/events',
      headers: { cookie: admin.cookie },
      payload: createEventPayload(),
    });

    expect(draftResponse.statusCode).toBe(200);

    const draftEventId = draftResponse.json().data.id as string;
    eventIds.push(draftEventId);

    const response = await app.inject({
      method: 'GET',
      url: '/api/v1/events',
    });

    expect(response.statusCode).toBe(200);

    const events = response.json().data as Array<{ id: string }>;

    expect(events.some((event) => event.id === publishedEventId)).toBe(true);
    expect(events.some((event) => event.id === draftEventId)).toBe(false);
  });

  it('filters upcoming competition events', async () => {
    const admin = await createUser(true);
    const { eventId, payload } = await createPublishedEvent(admin.cookie);

    const response = await app.inject({
      method: 'GET',
      url: '/api/v1/events?category=competition&when=upcoming',
    });

    expect(response.statusCode).toBe(200);

    const events = response.json().data as Array<{
      id: string;
      category: string;
      difficulty: string | null;
    }>;

    const event = events.find((item) => item.id === eventId);

    expect(event).toBeDefined();
    expect(event?.category).toBe('competition');
    expect(event?.difficulty).toBe(payload.difficulty);
  });

  it('includes running events in upcoming results and sorts them first', async () => {
    const admin = await createUser(true);
    const now = Date.now();

    const running = await createPublishedEvent(admin.cookie);
    const future = await createPublishedEvent(admin.cookie);

    await prisma.event.update({
      where: { id: running.eventId },
      data: {
        startsAt: new Date(now - 60 * 60 * 1000),
        endsAt: new Date(now + 60 * 60 * 1000),
      },
    });

    await prisma.event.update({
      where: { id: future.eventId },
      data: {
        startsAt: new Date(now + 3 * 60 * 60 * 1000),
        endsAt: new Date(now + 4 * 60 * 60 * 1000),
      },
    });

    const response = await app.inject({
      method: 'GET',
      url: '/api/v1/events?category=competition&when=upcoming',
    });

    expect(response.statusCode).toBe(200);

    const events = response.json().data as Array<{ id: string }>;
    const runningIndex = events.findIndex((event) => event.id === running.eventId);
    const futureIndex = events.findIndex((event) => event.id === future.eventId);

    expect(runningIndex).toBeGreaterThanOrEqual(0);
    expect(futureIndex).toBeGreaterThanOrEqual(0);
    expect(runningIndex).toBeLessThan(futureIndex);
  });

  it('returns past events with the newest event first', async () => {
    const admin = await createUser(true);
    const now = Date.now();

    const older = await createPublishedEvent(admin.cookie);
    const newer = await createPublishedEvent(admin.cookie);

    await prisma.event.update({
      where: { id: older.eventId },
      data: {
        startsAt: new Date(now - 8 * 60 * 60 * 1000),
        endsAt: new Date(now - 7 * 60 * 60 * 1000),
      },
    });

    await prisma.event.update({
      where: { id: newer.eventId },
      data: {
        startsAt: new Date(now - 4 * 60 * 60 * 1000),
        endsAt: new Date(now - 3 * 60 * 60 * 1000),
      },
    });

    const response = await app.inject({
      method: 'GET',
      url: '/api/v1/events?category=competition&when=past',
    });

    expect(response.statusCode).toBe(200);

    const events = response.json().data as Array<{ id: string }>;
    const olderIndex = events.findIndex((event) => event.id === older.eventId);
    const newerIndex = events.findIndex((event) => event.id === newer.eventId);

    expect(olderIndex).toBeGreaterThanOrEqual(0);
    expect(newerIndex).toBeGreaterThanOrEqual(0);
    expect(newerIndex).toBeLessThan(olderIndex);
  });

  it('rejects unauthenticated event creation', async () => {
    const response = await app.inject({
      method: 'POST',
      url: '/api/v1/events',
      payload: createEventPayload(),
    });

    expect(response.statusCode).toBe(401);
  });

  it('rejects event creation by a student without permission', async () => {
    const student = await createUser();

    const response = await app.inject({
      method: 'POST',
      url: '/api/v1/events',
      headers: { cookie: student.cookie },
      payload: createEventPayload(),
    });

    expect(response.statusCode).toBe(403);
  });

  it('rejects event creation with an invalid difficulty', async () => {
    const admin = await createUser(true);

    const response = await app.inject({
      method: 'POST',
      url: '/api/v1/events',
      headers: { cookie: admin.cookie },
      payload: {
        ...createEventPayload(),
        difficulty: 'expert',
      },
    });

    expect(response.statusCode).toBe(422);
  });

  it('allows Super Admin to create and edit an event', async () => {
    const admin = await createUser(true);
    const payload = createEventPayload();

    const createResponse = await app.inject({
      method: 'POST',
      url: '/api/v1/events',
      headers: { cookie: admin.cookie },
      payload,
    });

    expect(createResponse.statusCode).toBe(200);
    expect(createResponse.json().data.title).toBe(payload.title);
    expect(createResponse.json().data.category).toBe('competition');
    expect(createResponse.json().data.difficulty).toBe('beginner');

    const eventId = createResponse.json().data.id as string;
    eventIds.push(eventId);

    const updateResponse = await app.inject({
      method: 'PATCH',
      url: `/api/v1/events/${eventId}`,
      headers: { cookie: admin.cookie },
      payload: {
        title: 'Updated Coding Competition',
        difficulty: 'intermediate',
      },
    });

    expect(updateResponse.statusCode).toBe(200);
    expect(updateResponse.json().data.title).toBe('Updated Coding Competition');
    expect(updateResponse.json().data.difficulty).toBe('intermediate');
  });

  it('allows Super Admin to delete an event', async () => {
    const admin = await createUser(true);
    const { eventId } = await createPublishedEvent(admin.cookie);

    const response = await app.inject({
      method: 'DELETE',
      url: `/api/v1/events/${eventId}`,
      headers: { cookie: admin.cookie },
    });

    expect(response.statusCode).toBe(200);

    const deletedEvent = await prisma.event.findUnique({
      where: { id: eventId },
    });

    expect(deletedEvent).toBeNull();

    eventIds.splice(eventIds.indexOf(eventId), 1);
  });

  it('allows a student to register for a published event', async () => {
    const admin = await createUser(true);
    const student = await createUser();
    const { eventId } = await createPublishedEvent(admin.cookie);

    const response = await app.inject({
      method: 'POST',
      url: `/api/v1/events/${eventId}/register`,
      headers: { cookie: student.cookie },
    });

    expect(response.statusCode).toBe(200);

    const registration = await prisma.eventRegistration.findFirst({
      where: {
        eventId,
        userId: student.userId,
      },
    });

    expect(registration).not.toBeNull();
  });
});
