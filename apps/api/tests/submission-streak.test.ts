import { randomUUID } from 'node:crypto';
import { prisma } from '@pundit/db';
import type { FastifyInstance } from 'fastify';
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest';

import { buildApp } from '@/app';
import { createTestStudentDetails } from './helpers/registration';

const IST_OFFSET_MS = 5.5 * 60 * 60 * 1000;
const DAY_MS = 24 * 60 * 60 * 1000;

function istDateAt(daysFromToday: number, hourIst: number, minuteIst = 0): Date {
  const now = new Date();
  const shifted = new Date(now.getTime() + IST_OFFSET_MS);
  const midnightIstUtc =
    Date.UTC(shifted.getUTCFullYear(), shifted.getUTCMonth(), shifted.getUTCDate()) - IST_OFFSET_MS;

  return new Date(
    midnightIstUtc + daysFromToday * DAY_MS + hourIst * 60 * 60 * 1000 + minuteIst * 60 * 1000,
  );
}

describe('GET /api/v1/submissions/streak', () => {
  let app: FastifyInstance;
  const password = 'StrongPassword123';
  const userIds: string[] = [];

  async function createMember() {
    const email = `streak-${randomUUID()}@nitap.ac.in`;

    await app.inject({
      method: 'POST',
      url: '/api/v1/auth/register',
      payload: { email, password, fullName: 'Streak Test User', ...createTestStudentDetails() },
    });

    const user = await prisma.user.update({ where: { email }, data: { status: 'ACTIVE' } });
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

  async function createPublishedProblem(createdById: string) {
    return prisma.problem.create({
      data: {
        title: 'Streak Test Problem',
        slug: `streak-${randomUUID()}`,
        description: 'Add two numbers.',
        status: 'PUBLISHED',
        createdById,
      },
    });
  }

  async function insertSubmission(params: {
    userId: string;
    problemId: string;
    createdAt: Date;
    status?: 'ACCEPTED' | 'WRONG_ANSWER' | 'COMPILATION_ERROR';
    mode?: 'SUBMIT' | 'TEST';
  }) {
    return prisma.submission.create({
      data: {
        userId: params.userId,
        problemId: params.problemId,
        language: 'java',
        mode: params.mode ?? 'SUBMIT',
        sourceCode: 'class Main {}',
        status: params.status ?? 'ACCEPTED',
        createdAt: params.createdAt,
      },
    });
  }

  beforeAll(async () => {
    app = await buildApp();
  });

  afterEach(async () => {
    if (userIds.length > 0) {
      await prisma.submission.deleteMany({ where: { userId: { in: userIds } } });
      await prisma.problem.deleteMany({ where: { createdById: { in: userIds } } });
      await prisma.auditLog.deleteMany({ where: { actorId: { in: userIds } } });
      await prisma.user.deleteMany({ where: { id: { in: userIds } } });
      userIds.length = 0;
    }
  });

  afterAll(async () => {
    await app.close();
  });

  it('rejects unauthenticated requests', async () => {
    const response = await app.inject({
      method: 'GET',
      url: '/api/v1/submissions/streak',
    });

    expect(response.statusCode).toBe(401);
  });

  it('returns zeroed streak for a member with no submissions', async () => {
    const { cookie } = await createMember();

    const response = await app.inject({
      method: 'GET',
      url: '/api/v1/submissions/streak',
      headers: { cookie },
    });

    expect(response.statusCode).toBe(200);
    expect(response.json().data).toEqual({
      currentStreak: 0,
      longestStreak: 0,
      problemsSolved: 0,
      week: [
        { day: 'MON', isSolved: false },
        { day: 'TUE', isSolved: false },
        { day: 'WED', isSolved: false },
        { day: 'THU', isSolved: false },
        { day: 'FRI', isSolved: false },
        { day: 'SAT', isSolved: false },
        { day: 'SUN', isSolved: false },
      ],
      lastSolvedAt: null,
    });
  });

  it('calculates consecutive-day streak, counts same-day submissions once, and matches My Progress solved count', async () => {
    const { cookie, userId } = await createMember();
    const problemOne = await createPublishedProblem(userId);
    const problemTwo = await createPublishedProblem(userId);

    await insertSubmission({ userId, problemId: problemOne.id, createdAt: istDateAt(-2, 10) });
    await insertSubmission({ userId, problemId: problemOne.id, createdAt: istDateAt(-1, 14) });
    await insertSubmission({ userId, problemId: problemTwo.id, createdAt: istDateAt(0, 9) });
    await insertSubmission({ userId, problemId: problemOne.id, createdAt: istDateAt(0, 15) });

    await prisma.problemProgress.createMany({
      data: [
        { userId, problemId: problemOne.id, status: 'SOLVED', solvedAt: istDateAt(-2, 10) },
        { userId, problemId: problemTwo.id, status: 'SOLVED', solvedAt: istDateAt(0, 9) },
      ],
    });

    const [streakResponse, progressResponse] = await Promise.all([
      app.inject({ method: 'GET', url: '/api/v1/submissions/streak', headers: { cookie } }),
      app.inject({ method: 'GET', url: '/api/v1/submissions/progress', headers: { cookie } }),
    ]);

    const progressSolvedCount = (progressResponse.json().data as Array<{ status: string }>).filter(
      (item) => item.status === 'SOLVED',
    ).length;

    expect(streakResponse.statusCode).toBe(200);
    expect(streakResponse.json().data.currentStreak).toBe(3);
    expect(streakResponse.json().data.longestStreak).toBe(3);
    expect(streakResponse.json().data.problemsSolved).toBe(progressSolvedCount);
    expect(streakResponse.json().data.problemsSolved).toBe(2);
  });

  it('keeps problemsSolved consistent with My Progress when accepted submissions lack a problemProgress record', async () => {
    const { cookie, userId } = await createMember();
    const problem = await createPublishedProblem(userId);

    await insertSubmission({ userId, problemId: problem.id, createdAt: istDateAt(0, 10) });

    const [streakResponse, progressResponse] = await Promise.all([
      app.inject({ method: 'GET', url: '/api/v1/submissions/streak', headers: { cookie } }),
      app.inject({ method: 'GET', url: '/api/v1/submissions/progress', headers: { cookie } }),
    ]);

    const progressSolvedCount = (progressResponse.json().data as Array<{ status: string }>).filter(
      (item) => item.status === 'SOLVED',
    ).length;

    expect(streakResponse.statusCode).toBe(200);
    expect(streakResponse.json().data.currentStreak).toBe(1);
    expect(streakResponse.json().data.problemsSolved).toBe(progressSolvedCount);
    expect(streakResponse.json().data.problemsSolved).toBe(0);
  });

  it('handles submissions around midnight in IST correctly', async () => {
    const { cookie, userId } = await createMember();
    const problem = await createPublishedProblem(userId);

    await insertSubmission({ userId, problemId: problem.id, createdAt: istDateAt(-1, 23, 59) });
    await insertSubmission({ userId, problemId: problem.id, createdAt: istDateAt(0, 0, 1) });

    const response = await app.inject({
      method: 'GET',
      url: '/api/v1/submissions/streak',
      headers: { cookie },
    });

    expect(response.statusCode).toBe(200);
    expect(response.json().data.currentStreak).toBe(2);
    expect(response.json().data.longestStreak).toBe(2);
  });

  it('keeps current streak intact when today has not been solved yet', async () => {
    const { cookie, userId } = await createMember();
    const problem = await createPublishedProblem(userId);

    await insertSubmission({ userId, problemId: problem.id, createdAt: istDateAt(-2, 12) });
    await insertSubmission({ userId, problemId: problem.id, createdAt: istDateAt(-1, 12) });

    const response = await app.inject({
      method: 'GET',
      url: '/api/v1/submissions/streak',
      headers: { cookie },
    });

    expect(response.statusCode).toBe(200);
    expect(response.json().data.currentStreak).toBe(2);
    expect(response.json().data.longestStreak).toBe(2);
  });

  it('breaks the current streak after a complete day is missed', async () => {
    const { cookie, userId } = await createMember();
    const problem = await createPublishedProblem(userId);

    await insertSubmission({ userId, problemId: problem.id, createdAt: istDateAt(-3, 12) });
    await insertSubmission({ userId, problemId: problem.id, createdAt: istDateAt(-2, 12) });

    const response = await app.inject({
      method: 'GET',
      url: '/api/v1/submissions/streak',
      headers: { cookie },
    });

    expect(response.statusCode).toBe(200);
    expect(response.json().data.currentStreak).toBe(0);
    expect(response.json().data.longestStreak).toBe(2);
  });

  it('ignores non-accepted and test-mode submissions', async () => {
    const { cookie, userId } = await createMember();
    const problem = await createPublishedProblem(userId);

    await insertSubmission({
      userId,
      problemId: problem.id,
      createdAt: istDateAt(0, 12),
      status: 'WRONG_ANSWER',
    });
    await insertSubmission({
      userId,
      problemId: problem.id,
      createdAt: istDateAt(0, 13),
      status: 'ACCEPTED',
      mode: 'TEST',
    });

    const response = await app.inject({
      method: 'GET',
      url: '/api/v1/submissions/streak',
      headers: { cookie },
    });

    expect(response.statusCode).toBe(200);
    expect(response.json().data.currentStreak).toBe(0);
    expect(response.json().data.longestStreak).toBe(0);
    expect(response.json().data.problemsSolved).toBe(0);
    expect(response.json().data.lastSolvedAt).toBeNull();
  });

  it('isolates streak data to the authenticated member', async () => {
    const memberA = await createMember();
    const memberB = await createMember();
    const problem = await createPublishedProblem(memberA.userId);

    await insertSubmission({
      userId: memberA.userId,
      problemId: problem.id,
      createdAt: istDateAt(0, 12),
    });

    const responseB = await app.inject({
      method: 'GET',
      url: '/api/v1/submissions/streak',
      headers: { cookie: memberB.cookie },
    });

    expect(responseB.statusCode).toBe(200);
    expect(responseB.json().data.currentStreak).toBe(0);
    expect(responseB.json().data.problemsSolved).toBe(0);
  });
});
