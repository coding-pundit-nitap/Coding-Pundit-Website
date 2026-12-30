import { beforeEach, describe, expect, it, vi } from 'vitest';

import {
  countUserSolvedProgress,
  findUserAcceptedSubmissionDates,
} from '../repositories/submission.repository';

import { calculateStreak, getUserStreak } from './submission-streak.service';

vi.mock('../repositories/submission.repository', () => ({
  countUserSolvedProgress: vi.fn(),
  findUserAcceptedSubmissionDates: vi.fn(),
}));

describe('submission streak service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('returns zeroed streak and null lastSolvedAt when there are no accepted submissions', () => {
    const now = new Date('2026-12-30T10:00:00.000Z');
    const result = calculateStreak([], 0, now);

    expect(result).toEqual({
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

  it('calculates consecutive-day streak and Monday-to-Sunday week in IST', () => {
    const now = new Date('2026-12-30T10:00:00.000Z');
    const dates = [
      new Date('2026-12-30T08:00:00.000Z'),
      new Date('2026-12-29T08:00:00.000Z'),
      new Date('2026-12-28T08:00:00.000Z'),
    ];

    const result = calculateStreak(dates, 3, now);

    expect(result.currentStreak).toBe(3);
    expect(result.longestStreak).toBe(3);
    expect(result.problemsSolved).toBe(3);
    expect(result.lastSolvedAt).toBe('2026-12-30T08:00:00.000Z');
    expect(result.week).toEqual([
      { day: 'MON', isSolved: true },
      { day: 'TUE', isSolved: true },
      { day: 'WED', isSolved: true },
      { day: 'THU', isSolved: false },
      { day: 'FRI', isSolved: false },
      { day: 'SAT', isSolved: false },
      { day: 'SUN', isSolved: false },
    ]);
  });

  it('keeps the current streak intact if today has not been solved yet', () => {
    const now = new Date('2026-12-30T10:00:00.000Z');
    const dates = [new Date('2026-12-29T08:00:00.000Z'), new Date('2026-12-28T08:00:00.000Z')];

    const result = calculateStreak(dates, 2, now);

    expect(result.currentStreak).toBe(2);
    expect(result.longestStreak).toBe(2);
    expect(result.week[0]).toEqual({ day: 'MON', isSolved: true });
    expect(result.week[1]).toEqual({ day: 'TUE', isSolved: true });
    expect(result.week[2]).toEqual({ day: 'WED', isSolved: false });
  });

  it('breaks the current streak after a complete day is missed while preserving longestStreak', () => {
    const now = new Date('2026-12-30T10:00:00.000Z');
    const dates = [
      new Date('2026-12-28T08:00:00.000Z'),
      new Date('2026-12-27T08:00:00.000Z'),
      new Date('2026-12-26T08:00:00.000Z'),
    ];

    const result = calculateStreak(dates, 3, now);

    expect(result.currentStreak).toBe(0);
    expect(result.longestStreak).toBe(3);
  });

  it('counts multiple accepted submissions on the same IST day as a single streak day', () => {
    const now = new Date('2026-12-30T10:00:00.000Z');
    const dates = [
      new Date('2026-12-30T01:00:00.000Z'),
      new Date('2026-12-30T05:00:00.000Z'),
      new Date('2026-12-30T09:00:00.000Z'),
    ];

    const result = calculateStreak(dates, 2, now);

    expect(result.currentStreak).toBe(1);
    expect(result.longestStreak).toBe(1);
    expect(result.lastSolvedAt).toBe('2026-12-30T09:00:00.000Z');
  });

  it('uses IST midnight boundaries rather than UTC calendar dates', () => {
    const now = new Date('2026-12-30T18:35:00.000Z');
    const beforeMidnightIst = new Date('2026-12-30T18:29:59.999Z');
    const afterMidnightIst = new Date('2026-12-30T18:30:00.000Z');

    const result = calculateStreak([beforeMidnightIst, afterMidnightIst], 2, now);

    expect(result.currentStreak).toBe(2);
    expect(result.longestStreak).toBe(2);
    expect(result.week[2]).toEqual({ day: 'WED', isSolved: true });
    expect(result.week[3]).toEqual({ day: 'THU', isSolved: true });
  });

  it('loads accepted submission dates and solved progress count from repository for the user', async () => {
    const now = new Date('2026-12-30T10:00:00.000Z');
    vi.mocked(findUserAcceptedSubmissionDates).mockResolvedValue([
      new Date('2026-12-30T06:00:00.000Z'),
    ]);
    vi.mocked(countUserSolvedProgress).mockResolvedValue(4);

    const result = await getUserStreak('user-1', now);

    expect(findUserAcceptedSubmissionDates).toHaveBeenCalledWith('user-1');
    expect(countUserSolvedProgress).toHaveBeenCalledWith('user-1');
    expect(result.currentStreak).toBe(1);
    expect(result.problemsSolved).toBe(4);
  });

  it('uses My Progress solved count even when accepted submissions exist without solved progress', async () => {
    const now = new Date('2026-12-30T10:00:00.000Z');
    vi.mocked(findUserAcceptedSubmissionDates).mockResolvedValue([
      new Date('2026-12-30T06:00:00.000Z'),
    ]);
    vi.mocked(countUserSolvedProgress).mockResolvedValue(0);

    const result = await getUserStreak('user-1', now);

    expect(result.currentStreak).toBe(1);
    expect(result.problemsSolved).toBe(0);
  });
});
