import { randomUUID } from 'node:crypto';
import type { FastifyInstance } from 'fastify';
import { PERMISSIONS } from '@pundit/contracts';
import { prisma } from '@pundit/db';
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest';

import { buildApp } from '@/app';
import { getDailyChallengeDateInfo } from '@/modules/daily-challenge/lib/daily-challenge-date';
import {
  recordAcceptedDailyChallengeSolve,
} from '@/modules/daily-challenge/repositories/daily-challenge.repository';
import { createTestStudentDetails } from './helpers/registration';

describe('Daily Challenge API', () => {
  let app: FastifyInstance;
  const password = 'StrongPassword123';
  const userIds: string[] = [];
  const challengeDates: Date[] = [];
  const roleIds: string[] = [];

  function getDateFromToday(days: number) {
    const date = getDailyChallengeDateInfo().dateKey;
    date.setUTCDate(date.getUTCDate() + days);

    return date;
  }

  function schedule(cookie: string, date: Date, problemId: string) {
    return app.inject({
      method: 'POST',
      url: '/api/v1/daily-challenge/admin',
      headers: { cookie },
      payload: { date: date.toISOString().slice(0, 10), problemId },
    });
  }

  async function createUser(isSuperAdmin = false) {
    const email = `daily-challenge-${randomUUID()}@nitap.ac.in`;

    const registration = await app.inject({
      method: 'POST',
      url: '/api/v1/auth/register',
      payload: {
        email,
        password,
        fullName: 'Daily Challenge Test User',
        ...createTestStudentDetails(),
      },
    });

    if (registration.statusCode !== 201) {
      throw new Error(
        `Could not register test user (${registration.statusCode}): ${registration.body}`,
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

    const cookieHeader = response.headers['set-cookie'];
    const cookies = Array.isArray(cookieHeader) ? cookieHeader : [cookieHeader];
    const cookie = cookies.find((value) => value?.startsWith('pundit_access='))?.split(';')[0];

    if (!cookie) throw new Error('Access cookie missing');

    return { cookie, userId: user.id };
  }

  async function createPublishedProblem(cookie: string) {
    const slug = `daily-challenge-${randomUUID()}`;

    const response = await app.inject({
      method: 'POST',
      url: '/api/v1/problems',
      headers: { cookie },
      payload: {
        title: 'Daily Challenge Test Problem',
        slug,
        description: 'Return the sum of two integers.',
        difficulty: 'EASY',
        examples: [{ input: '2, 3', output: '5' }],
        testCases: [{ input: '2, 3', expectedOutput: '5' }],
        tags: ['Array'],
      },
    });

    if (response.statusCode !== 200) {
      throw new Error(`Problem creation failed (${response.statusCode}): ${response.body}`);
    }

    const problemId = response.json().data.id;

    const publishResponse = await app.inject({
      method: 'PATCH',
      url: `/api/v1/problems/${problemId}`,
      headers: { cookie },
      payload: { status: 'PUBLISHED' },
    });

    if (publishResponse.statusCode !== 200) {
      throw new Error(`Problem publishing failed: ${publishResponse.body}`);
    }

    return { problemId, slug };
  }

  beforeAll(async () => {
    app = await buildApp();
  });

  afterEach(async () => {
    if (challengeDates.length > 0) {
      await prisma.dailyChallenge.deleteMany({
        where: { date: { in: challengeDates } },
      });
    }

    if (userIds.length > 0) {
      await prisma.submission.deleteMany({
        where: { userId: { in: userIds } },
      });

      await prisma.problem.deleteMany({
        where: { createdById: { in: userIds } },
      });

      await prisma.auditLog.deleteMany({
        where: { actorId: { in: userIds } },
      });

      await prisma.user.deleteMany({
        where: { id: { in: userIds } },
      });
    }

    await prisma.role.deleteMany({ where: { id: { in: roleIds } } });

    challengeDates.length = 0;
    roleIds.length = 0;
    userIds.length = 0;
  });

  afterAll(async () => {
    await app.close();
  });

  it('returns the same public daily challenge for concurrent requests', async () => {
    const admin = await createUser(true);
    await createPublishedProblem(admin.cookie);

    const dateKey = getDailyChallengeDateInfo().dateKey;
    challengeDates.push(dateKey);

    const responses = await Promise.all(
      Array.from({ length: 5 }, () =>
        app.inject({
          method: 'GET',
          url: '/api/v1/daily-challenge',
        }),
      ),
    );

    for (const response of responses) {
      expect(response.statusCode).toBe(200);
      expect(response.json().data).toMatchObject({
        number: expect.any(Number),
        slug: expect.any(String),
        title: expect.any(String),
        difficulty: expect.any(String),
        topics: expect.any(Array),
        summary: expect.any(String),
        estimatedMinutes: expect.any(Number),
        solvedCount: expect.any(Number),
        resetsAt: expect.any(String),
      });
    }

    const first = responses[0]!.json().data;

    for (const response of responses.slice(1)) {
      expect(response.json().data.number).toBe(first.number);
      expect(response.json().data.slug).toBe(first.slug);
    }

    const savedChallenge = await prisma.dailyChallenge.findUnique({
      where: { date: dateKey },
    });

    expect(savedChallenge).not.toBeNull();

    await prisma.submission.create({
      data: {
        userId: admin.userId,
        problemId: savedChallenge!.problemId,
        language: 'java',
        mode: 'SUBMIT',
        sourceCode: 'test submission',
        status: 'ACCEPTED',
        passedTestCases: 1,
        totalTestCases: 1,
        pointsEarned: 1,
        totalPoints: 1,
      },
    });

    const updatedResponse = await app.inject({
      method: 'GET',
      url: '/api/v1/daily-challenge',
    });

    expect(updatedResponse.json().data.solvedCount).toBe(1);

    await prisma.submission.createMany({
      data: [
        {
          userId: admin.userId,
          problemId: savedChallenge!.problemId,
          language: 'java',
          mode: 'SUBMIT',
          sourceCode: 'duplicate accepted submission',
          status: 'ACCEPTED',
          passedTestCases: 1,
          totalTestCases: 1,
          pointsEarned: 1,
          totalPoints: 1,
        },
        {
          userId: admin.userId,
          problemId: savedChallenge!.problemId,
          language: 'java',
          mode: 'TEST',
          sourceCode: 'test mode submission',
          status: 'ACCEPTED',
          passedTestCases: 1,
          totalTestCases: 1,
          pointsEarned: 1,
          totalPoints: 1,
        },
      ],
    });

    const duplicateResponse = await app.inject({
      method: 'GET',
      url: '/api/v1/daily-challenge',
    });

    expect(duplicateResponse.json().data.solvedCount).toBe(1);

    const secondUser = await createUser();

    await prisma.submission.create({
      data: {
        userId: secondUser.userId,
        problemId: savedChallenge!.problemId,
        language: 'java',
        mode: 'SUBMIT',
        sourceCode: 'second member accepted submission',
        status: 'ACCEPTED',
        passedTestCases: 1,
        totalTestCases: 1,
        pointsEarned: 1,
        totalPoints: 1,
      },
    });

    const twoMembersResponse = await app.inject({
      method: 'GET',
      url: '/api/v1/daily-challenge',
    });

    expect(twoMembersResponse.json().data.solvedCount).toBe(2);
  });

  it('keeps challenge numbers in calendar-date order when a future day is scheduled first', async () => {
    const admin = await createUser(true);
    const problem = await createPublishedProblem(admin.cookie);

    const today = getDailyChallengeDateInfo().dateKey;
    const tomorrow = new Date(today);
    tomorrow.setUTCDate(tomorrow.getUTCDate() + 1);

    challengeDates.push(today, tomorrow);

    const tomorrowKey = tomorrow.toISOString().slice(0, 10);

    const scheduleResponse = await app.inject({
      method: 'POST',
      url: '/api/v1/daily-challenge/admin',
      headers: { cookie: admin.cookie },
      payload: { date: tomorrowKey, problemId: problem.problemId },
    });

    expect(scheduleResponse.statusCode).toBe(200);

    const todayResponse = await app.inject({
      method: 'GET',
      url: '/api/v1/daily-challenge',
    });

    expect(todayResponse.statusCode).toBe(200);

    const todayChallenge = await prisma.dailyChallenge.findUnique({
      where: { date: today },
    });
    const tomorrowChallenge = await prisma.dailyChallenge.findUnique({
      where: { date: tomorrow },
    });

    expect(todayChallenge).not.toBeNull();
    expect(tomorrowChallenge).not.toBeNull();
    expect(todayChallenge!.number).toBeLessThan(tomorrowChallenge!.number);
  });

  it(
    'records the first daily challenge start and returns only today’s fastest solvers',
    async () => {
      const admin = await createUser(true);
      await createPublishedProblem(admin.cookie);
      const dateKey = getDailyChallengeDateInfo().dateKey;
      challengeDates.push(dateKey);
      const challengeResponse = await app.inject({ method: 'GET', url: '/api/v1/daily-challenge' });
      expect(challengeResponse.statusCode).toBe(200);

      const empty = await app.inject({ method: 'GET', url: '/api/v1/daily-challenge/top-solvers' });
      expect(empty.statusCode).toBe(200);
      expect(empty.json().data).toEqual([]);

      const unauthenticated = await app.inject({
        method: 'POST',
        url: '/api/v1/daily-challenge/start',
      });
      expect(unauthenticated.statusCode).toBe(401);

      const firstStart = await app.inject({
        method: 'POST',
        url: '/api/v1/daily-challenge/start',
        headers: { cookie: admin.cookie },
      });
      const originalStartedAt = firstStart.json().data.startedAt;

      await new Promise((resolve) => setTimeout(resolve, 10));
      const secondStart = await app.inject({
        method: 'POST',
        url: '/api/v1/daily-challenge/start',
        headers: { cookie: admin.cookie },
      });
      expect(secondStart.json().data.startedAt).toBe(originalStartedAt);

      const challenge = await prisma.dailyChallenge.findUnique({ where: { date: dateKey } });
      await recordAcceptedDailyChallengeSolve({
        userId: admin.userId,
        problemId: challenge!.problemId,
        submittedAt: new Date(new Date(originalStartedAt).getTime() + 45_000),
      });

      const topSolvers = await app.inject({
        method: 'GET',
        url: '/api/v1/daily-challenge/top-solvers',
      });
      expect(topSolvers.statusCode).toBe(200);
      expect(topSolvers.json().data).toEqual([
        {
          id: admin.userId,
          rank: 1,
          fullName: 'Daily Challenge Test User',
          avatarUrl: null,
          timeTakenSeconds: 45,
          status: 'SOLVED',
        },
      ]);
      expect(topSolvers.body).not.toContain('rollNumber');
    },
  );

  it('rejects unauthenticated admin scheduling', async () => {
    const response = await app.inject({
      method: 'POST',
      url: '/api/v1/daily-challenge/admin',
      payload: { date: '2027-01-01', problemId: randomUUID() },
    });

    expect(response.statusCode).toBe(401);
  });

  it('rejects scheduling by a non-admin user', async () => {
    const user = await createUser();

    const response = await app.inject({
      method: 'POST',
      url: '/api/v1/daily-challenge/admin',
      headers: { cookie: user.cookie },
      payload: { date: '2027-01-01', problemId: randomUUID() },
    });

    expect(response.statusCode).toBe(403);
  });

  it('rejects invalid scheduling input', async () => {
    const admin = await createUser(true);

    const response = await app.inject({
      method: 'POST',
      url: '/api/v1/daily-challenge/admin',
      headers: { cookie: admin.cookie },
      payload: { date: 'not-a-date', problemId: 'invalid-id' },
    });

    expect(response.statusCode).toBe(422);
  });

  it('allows Super Admin to schedule a published problem for a future IST date', async () => {
    const admin = await createUser(true);
    const problem = await createPublishedProblem(admin.cookie);

    const futureDate = getDailyChallengeDateInfo().dateKey;
    futureDate.setUTCDate(futureDate.getUTCDate() + 1);

    const date = futureDate.toISOString().slice(0, 10);
    challengeDates.push(futureDate);

    const response = await app.inject({
      method: 'POST',
      url: '/api/v1/daily-challenge/admin',
      headers: { cookie: admin.cookie },
      payload: { date, problemId: problem.problemId },
    });

    expect(response.statusCode).toBe(200);
    expect(response.json().data).toMatchObject({
      date,
      problemId: problem.problemId,
      title: 'Daily Challenge Test Problem',
    });

    const auditLog = await prisma.auditLog.findFirst({
      where: {
        actorId: admin.userId,
        action: 'DAILY_CHALLENGE_SCHEDULED',
      },
    });

    expect(auditLog).not.toBeNull();
  });

  it('does not pick a problem that is already scheduled for a coming day', async () => {
    const admin = await createUser(true);
    const scheduled = [];
    challengeDates.push(getDateFromToday(0));

    for (const days of [1, 2, 3, 4]) {
      const problem = await createPublishedProblem(admin.cookie);
      const date = getDateFromToday(days);
      challengeDates.push(date);
      scheduled.push(problem.slug);
      expect((await schedule(admin.cookie, date, problem.problemId)).statusCode).toBe(200);
    }

    await createPublishedProblem(admin.cookie);

    const response = await app.inject({ method: 'GET', url: '/api/v1/daily-challenge' });

    expect(response.statusCode).toBe(200);
    expect(scheduled).not.toContain(response.json().data.slug);
  });

  it('picks another problem when the one for today is no longer published', async () => {
    const admin = await createUser(true);
    const removed = await createPublishedProblem(admin.cookie);
    await createPublishedProblem(admin.cookie);

    const today = getDateFromToday(0);
    challengeDates.push(today);

    const challenge = await prisma.dailyChallenge.create({
      data: { date: today, number: 100_000, problemId: removed.problemId },
    });
    await prisma.problem.update({ where: { id: removed.problemId }, data: { status: 'DRAFT' } });

    const response = await app.inject({ method: 'GET', url: '/api/v1/daily-challenge' });

    expect(response.statusCode).toBe(200);
    expect(response.json().data.number).toBe(challenge.number);
    expect(response.json().data.slug).not.toBe(removed.slug);
  });

  it('rejects scheduling for today or a past date', async () => {
    const admin = await createUser(true);

    for (const days of [0, -1]) {
      const response = await schedule(admin.cookie, getDateFromToday(days), randomUUID());

      expect(response.statusCode).toBe(422);
    }
  });

  it('rejects scheduling an unpublished problem', async () => {
    const admin = await createUser(true);
    const problem = await createPublishedProblem(admin.cookie);
    await prisma.problem.update({ where: { id: problem.problemId }, data: { status: 'DRAFT' } });

    const response = await schedule(admin.cookie, getDateFromToday(1), problem.problemId);

    expect(response.statusCode).toBe(404);
  });

  it('rejects scheduling by a member who can write but not publish', async () => {
    const writer = await createUser();
    const role = await prisma.role.create({
      data: {
        slug: `writer-${randomUUID()}`,
        name: 'Writer',
        permissions: { create: { permission: PERMISSIONS.CONTENT_WRITE } },
        users: { create: { userId: writer.userId } },
      },
    });
    roleIds.push(role.id);

    const response = await schedule(writer.cookie, getDateFromToday(1), randomUUID());

    expect(response.statusCode).toBe(403);
  });
});
