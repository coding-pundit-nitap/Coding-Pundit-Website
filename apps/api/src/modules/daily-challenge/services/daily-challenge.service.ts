import type { ScheduleDailyChallengeInput } from '@pundit/contracts';

import { NotFoundError, ValidationError } from '@/lib/errors';
import { createAuditLog } from '@/modules/audit/services/audit.service';

import {
  countDailyChallengeSolves,
  createDailyChallengeStart,
  createDailyChallengeRecord,
  findDailyChallengeByDate,
  findDailyChallengeTopSolvers,
  findPublishedProblem,
  findPublishedProblemsForDailyChallenge,
  updateDailyChallengeProblem,
  withDailyChallengeTransaction,
} from '../repositories/daily-challenge.repository';
import { getDailyChallengeDateInfo, parseIstDateKey } from '../lib/daily-challenge-date';

const DAY_MS = 24 * 60 * 60 * 1000;
const RECENT_DAYS = 30;

function getSummary(description: string): string {
  const cleaned = description.replace(/\s+/g, ' ').trim();
  if (!cleaned) return 'Solve today’s coding challenge.';
  const sentence = cleaned.match(/^.*?[.!?](?=\s|$)/);
  return (sentence?.[0] ?? cleaned).slice(0, 300);
}

function getEstimatedMinutes(difficulty: string): number {
  if (difficulty === 'MEDIUM') return 30;
  if (difficulty === 'HARD') return 45;
  return 15;
}

function chooseProblem(
  problems: Awaited<ReturnType<typeof findPublishedProblemsForDailyChallenge>>,
  dateKey: Date,
) {
  if (problems.length === 0) {
    throw new NotFoundError('Published problem');
  }

  const cutoff = new Date(dateKey.getTime() - RECENT_DAYS * DAY_MS);
  const available = problems.filter(
    (problem) => !problem.dailyChallenges.some((challenge) => challenge.date >= cutoff),
  );

  if (available.length > 0) {
    return available[Math.floor(Math.random() * available.length)];
  }

  return [...problems].sort((a, b) => {
    const aDate = a.dailyChallenges[0]?.date.getTime() ?? 0;
    const bDate = b.dailyChallenges[0]?.date.getTime() ?? 0;
    return aDate - bDate;
  })[0];
}

export async function getDailyChallenge(now: Date = new Date()) {
  const { dateKey, startAt, endAt, resetsAt } = getDailyChallengeDateInfo(now);

  const challenge = await withDailyChallengeTransaction(async (tx) => {
    const existing = await findDailyChallengeByDate(dateKey, tx);
    if (existing?.problem.status === 'PUBLISHED') return existing;

    const problems = await findPublishedProblemsForDailyChallenge(tx);
    const selected = chooseProblem(problems, dateKey);

    if (!selected) {
      throw new NotFoundError('Published problem');
    }

    if (existing) return updateDailyChallengeProblem(existing.id, selected.id, tx);

    return createDailyChallengeRecord(
      {
        date: dateKey,
        problemId: selected.id,
      },
      tx,
    );
  });

  const solvedCount = await countDailyChallengeSolves(challenge.problemId, startAt, endAt);

  return {
    number: challenge.number,
    slug: challenge.problem.slug,
    title: challenge.problem.title,
    difficulty: challenge.problem.difficulty,
    topics: challenge.problem.tags.map(({ tag }) => tag.name),
    summary: getSummary(challenge.problem.description),
    estimatedMinutes: getEstimatedMinutes(challenge.problem.difficulty),
    solvedCount,
    resetsAt,
  };
}

export async function scheduleDailyChallenge(
  input: ScheduleDailyChallengeInput,
  actorId: string,
  now: Date = new Date(),
) {
  const today = getDailyChallengeDateInfo(now).dateKey;
  const date = parseIstDateKey(input.date);

  if (date <= today) {
    throw new ValidationError([
      {
        field: 'date',
        message: 'Daily challenge can only be scheduled for a future IST date',
      },
    ]);
  }

  return withDailyChallengeTransaction(async (tx) => {
    const problem = await findPublishedProblem(input.problemId, tx);

    if (!problem) {
      throw new NotFoundError('Published problem');
    }

    const existing = await findDailyChallengeByDate(date, tx);
    const challenge = existing
      ? await updateDailyChallengeProblem(existing.id, problem.id, tx)
      : await createDailyChallengeRecord(
          {
            date,
            problemId: problem.id,
          },
          tx,
        );

    await createAuditLog(
      {
        actorId,
        action: existing ? 'DAILY_CHALLENGE_UPDATED' : 'DAILY_CHALLENGE_SCHEDULED',
        targetType: 'DAILY_CHALLENGE',
        targetId: challenge.id,
        metadata: {
          date: input.date,
          problemId: problem.id,
          problemTitle: problem.title,
        },
      },
      tx,
    );

    return {
      date: input.date,
      number: challenge.number,
      problemId: challenge.problemId,
      title: challenge.problem.title,
    };
  });
}

export async function startDailyChallenge(userId: string, now: Date = new Date()) {
  const { dateKey } = getDailyChallengeDateInfo(now);
  const challenge = await findDailyChallengeByDate(dateKey);
  if (!challenge || challenge.problem.status !== 'PUBLISHED') {
    throw new NotFoundError('Daily challenge');
  }

  return createDailyChallengeStart({ dailyChallengeId: challenge.id, userId });
}

export async function getDailyChallengeTopSolvers(now: Date = new Date()) {
  const { dateKey } = getDailyChallengeDateInfo(now);
  const challenge = await findDailyChallengeTopSolvers(dateKey);

  return (challenge?.solves ?? [])
    .filter((solve) => solve.solvedAt !== null)
    .sort((a, b) => {
      const aSeconds = a.solvedAt!.getTime() - a.startedAt.getTime();
      const bSeconds = b.solvedAt!.getTime() - b.startedAt.getTime();
      return (
        aSeconds - bSeconds ||
        a.solvedAt!.getTime() - b.solvedAt!.getTime() ||
        a.id.localeCompare(b.id)
      );
    })
    .slice(0, 5)
    .map((solve, index) => ({
      id: solve.user.id,
      rank: index + 1,
      fullName: solve.user.fullName,
      avatarUrl: solve.user.avatarUrl,
      timeTakenSeconds: Math.max(
        0,
        Math.floor((solve.solvedAt!.getTime() - solve.startedAt.getTime()) / 1000),
      ),
      status: 'SOLVED' as const,
    }));
}
