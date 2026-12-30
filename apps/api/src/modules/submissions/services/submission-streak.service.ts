import { STREAK_WEEKDAYS, streakSchema, type Streak } from '@pundit/contracts';

import {
  countUserSolvedProgress,
  findUserAcceptedSubmissionDates,
} from '../repositories/submission.repository';

const IST_OFFSET_MS = 5.5 * 60 * 60 * 1000;
const DAY_MS = 24 * 60 * 60 * 1000;

function toIstDayIndex(date: Date): number {
  return Math.floor((date.getTime() + IST_OFFSET_MS) / DAY_MS);
}

function getMondayDayIndex(now: Date): number {
  const shifted = new Date(now.getTime() + IST_OFFSET_MS);
  const mondayOffset = (shifted.getUTCDay() + 6) % 7;

  return toIstDayIndex(now) - mondayOffset;
}

function computeCurrentStreak(solvedDays: Set<number>, todayIndex: number): number {
  let cursor = solvedDays.has(todayIndex) ? todayIndex : todayIndex - 1;

  if (!solvedDays.has(cursor)) {
    return 0;
  }

  let streak = 0;

  while (solvedDays.has(cursor)) {
    streak += 1;
    cursor -= 1;
  }

  return streak;
}

function computeLongestStreak(sortedDays: number[]): number {
  let longest = 0;
  let current = 0;
  let previous: number | null = null;

  for (const day of sortedDays) {
    current = previous !== null && day === previous + 1 ? current + 1 : 1;
    if (current > longest) {
      longest = current;
    }
    previous = day;
  }

  return longest;
}

export function calculateStreak(
  acceptedSubmissionDates: Date[],
  problemsSolved: number,
  now: Date = new Date(),
): Streak {
  const solvedDays = new Set<number>();
  let latestDate: Date | null = null;

  for (const date of acceptedSubmissionDates) {
    solvedDays.add(toIstDayIndex(date));

    if (latestDate === null || date.getTime() > latestDate.getTime()) {
      latestDate = date;
    }
  }

  const sortedDays = [...solvedDays].sort((a, b) => a - b);
  const todayIndex = toIstDayIndex(now);
  const mondayIndex = getMondayDayIndex(now);

  return streakSchema.parse({
    currentStreak: computeCurrentStreak(solvedDays, todayIndex),
    longestStreak: computeLongestStreak(sortedDays),
    problemsSolved,
    week: STREAK_WEEKDAYS.map((day, index) => ({
      day,
      isSolved: solvedDays.has(mondayIndex + index),
    })),
    lastSolvedAt: latestDate ? latestDate.toISOString() : null,
  });
}

export async function getUserStreak(userId: string, now: Date = new Date()): Promise<Streak> {
  const [acceptedDates, problemsSolved] = await Promise.all([
    findUserAcceptedSubmissionDates(userId),
    countUserSolvedProgress(userId),
  ]);

  return calculateStreak(acceptedDates, problemsSolved, now);
}
