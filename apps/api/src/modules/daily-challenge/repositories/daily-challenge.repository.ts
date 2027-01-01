import { prisma } from '@pundit/db';
import type { Prisma, PrismaClient } from '@pundit/db';

type DailyChallengeTransaction = Parameters<Parameters<PrismaClient['$transaction']>[0]>[0];
type DailyChallengeDb = PrismaClient | DailyChallengeTransaction;

const dailyChallengeInclude = {
  problem: {
    include: {
      tags: { include: { tag: true } },
    },
  },
} as const;

type DailyChallengeWithProblem = Prisma.DailyChallengeGetPayload<{
  include: typeof dailyChallengeInclude;
}>;

export async function withDailyChallengeTransaction<T>(
  callback: (tx: DailyChallengeTransaction) => Promise<T>,
): Promise<T> {
  return prisma.$transaction(
    async (tx) => {
      await tx.$queryRaw`SELECT 1 FROM pg_advisory_xact_lock(834721, 1)`;
      return callback(tx);
    },
    { timeout: 15000 },
  );
}

export function findDailyChallengeByDate(
  date: Date,
  db: DailyChallengeDb = prisma,
): Promise<DailyChallengeWithProblem | null> {
  return db.dailyChallenge.findUnique({
    where: { date },
    include: dailyChallengeInclude,
  });
}

export function findPublishedProblem(id: string, db: DailyChallengeDb = prisma) {
  return db.problem.findFirst({
    where: { id, status: 'PUBLISHED' },
    select: { id: true, title: true },
  });
}

export async function findPublishedProblemsForDailyChallenge(db: DailyChallengeDb = prisma) {
  return db.problem.findMany({
    where: { status: 'PUBLISHED' },
    include: {
      tags: { include: { tag: true } },
      dailyChallenges: {
        select: { date: true },
        orderBy: { date: 'desc' },
      },
    },
  });
}

export async function createDailyChallengeRecord(
  data: { date: Date; problemId: string },
  db: DailyChallengeDb,
): Promise<DailyChallengeWithProblem> {
  const laterChallenges = await db.dailyChallenge.findMany({
    where: { date: { gt: data.date } },
    orderBy: { date: 'desc' },
    select: { id: true, number: true },
  });

  for (const challenge of laterChallenges) {
    await db.dailyChallenge.update({
      where: { id: challenge.id },
      data: { number: challenge.number + 1 },
    });
  }

  const earlierCount = await db.dailyChallenge.count({
    where: { date: { lt: data.date } },
  });

  return db.dailyChallenge.create({
    data: { ...data, number: earlierCount + 1 },
    include: dailyChallengeInclude,
  });
}

export function updateDailyChallengeProblem(
  id: string,
  problemId: string,
  db: DailyChallengeDb,
): Promise<DailyChallengeWithProblem> {
  return db.dailyChallenge.update({
    where: { id },
    data: { problemId },
    include: dailyChallengeInclude,
  });
}

export async function countDailyChallengeSolves(
  problemId: string,
  startAt: Date,
  endAt: Date,
): Promise<number> {
  const solvedMembers = await prisma.submission.findMany({
    where: {
      problemId,
      mode: 'SUBMIT',
      status: 'ACCEPTED',
      createdAt: { gte: startAt, lt: endAt },
    },
    distinct: ['userId'],
    select: { userId: true },
  });

  return solvedMembers.length;
}

export function createDailyChallengeStart(data: { dailyChallengeId: string; userId: string }) {
  return prisma.dailyChallengeSolve.upsert({
    where: { dailyChallengeId_userId: data },
    create: data,
    update: {},
    select: { startedAt: true },
  });
}

export function findDailyChallengeTopSolvers(date: Date) {
  return prisma.dailyChallenge.findFirst({
    where: { date, problem: { status: 'PUBLISHED' } },
    select: {
      solves: {
        where: { solvedAt: { not: null }, user: { status: 'ACTIVE' } },
        select: {
          id: true,
          startedAt: true,
          solvedAt: true,
          user: { select: { id: true, fullName: true, avatarUrl: true } },
        },
      },
    },
  });
}

export async function recordAcceptedDailyChallengeSolve(
  data: {
    userId: string;
    problemId: string;
    submittedAt: Date;
  },
  db: DailyChallengeDb = prisma,
) {
  const istDate = new Date(data.submittedAt.getTime() + 5.5 * 60 * 60 * 1000);
  const date = new Date(
    Date.UTC(istDate.getUTCFullYear(), istDate.getUTCMonth(), istDate.getUTCDate()),
  );
  const challenge = await db.dailyChallenge.findUnique({
    where: { date },
    select: { id: true, problemId: true },
  });
  if (!challenge || challenge.problemId !== data.problemId) return;

  await db.dailyChallengeSolve.createMany({
    data: [
      {
        dailyChallengeId: challenge.id,
        userId: data.userId,
        startedAt: data.submittedAt,
        solvedAt: data.submittedAt,
      },
    ],
    skipDuplicates: true,
  });
  await db.dailyChallengeSolve.updateMany({
    where: { dailyChallengeId: challenge.id, userId: data.userId, solvedAt: null },
    data: { solvedAt: data.submittedAt },
  });
}
