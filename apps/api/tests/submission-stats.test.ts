import { randomUUID } from 'node:crypto';
import { prisma } from '@pundit/db';
import type { FastifyInstance } from 'fastify';
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest';

import { buildApp } from '@/app';
import { createTestStudentDetails } from './helpers/registration';

describe('Solved problem count', () => {
  let app: FastifyInstance;
  const password = 'StrongPassword123';
  const userIds: string[] = [];

  async function createMember() {
    const email = `solved-${randomUUID()}@nitap.ac.in`;

    await app.inject({
      method: 'POST',
      url: '/api/v1/auth/register',
      payload: { email, password, fullName: 'Solved Test User', ...createTestStudentDetails() },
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

  async function createSolvedProblem(userId: string, status: 'PUBLISHED' | 'ARCHIVED') {
    const problem = await prisma.problem.create({
      data: {
        title: 'Solved Test Problem',
        slug: `solved-${randomUUID()}`,
        description: 'Add two numbers.',
        status,
        createdById: userId,
      },
    });

    await prisma.submission.create({
      data: {
        userId,
        problemId: problem.id,
        language: 'java',
        mode: 'SUBMIT',
        sourceCode: 'class Main {}',
        status: 'ACCEPTED',
      },
    });
    await prisma.problemProgress.create({
      data: { userId, problemId: problem.id, status: 'SOLVED', solvedAt: new Date() },
    });
  }

  beforeAll(async () => {
    app = await buildApp();
  });

  afterEach(async () => {
    await prisma.submission.deleteMany({ where: { userId: { in: userIds } } });
    await prisma.problem.deleteMany({ where: { createdById: { in: userIds } } });
    await prisma.auditLog.deleteMany({ where: { actorId: { in: userIds } } });
    await prisma.user.deleteMany({ where: { id: { in: userIds } } });
    userIds.length = 0;
  });

  afterAll(async () => {
    await app.close();
  });

  it('leaves out an unpublished problem in both the stats and the progress', async () => {
    const { cookie, userId } = await createMember();
    await createSolvedProblem(userId, 'PUBLISHED');
    await createSolvedProblem(userId, 'ARCHIVED');

    const [stats, progress] = await Promise.all(
      ['stats', 'progress'].map((name) =>
        app.inject({ method: 'GET', url: `/api/v1/submissions/${name}`, headers: { cookie } }),
      ),
    );

    expect(stats?.json().data.solvedProblems).toBe(1);
    expect(stats?.json().data.totalSubmissions).toBe(2);
    expect(progress?.json().data).toHaveLength(1);
  });
});
