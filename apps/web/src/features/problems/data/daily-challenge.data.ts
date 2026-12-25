import type { DailyChallenge, Streak, TopSolver } from '@pundit/contracts';
import type { Problem } from '../interfaces/problem.interface';

export const mockDailyChallenge: Omit<DailyChallenge, 'resetsAt'> = {
  number: 47,
  slug: 'pair-with-target-sum',
  title: 'Pair With Target Sum',
  difficulty: 'EASY',
  topics: ['Arrays', 'Hashing'],
  summary: 'Given an array of integers, find the two positions whose values add up to a target.',
  estimatedMinutes: 15,
  solvedCount: 5,
};

export const mockDailyChallengeProblem: Problem = {
  id: '550e8400-e29b-41d4-a716-446655440047',
  title: 'Pair With Target Sum',
  slug: 'pair-with-target-sum',
  description:
    'Given an array of integers and a target value, find the indices of two distinct elements whose sum equals the target. Exactly one valid pair is guaranteed. Print the two indices in increasing order.',
  constraints: `2 <= N <= 100000
-10^9 <= A[i], target <= 10^9`,
  difficulty: 'EASY',
  status: 'PUBLISHED',
  timeLimitMs: 2000,
  memoryLimitKB: 128000,
  createdById: '550e8400-e29b-41d4-a716-446655440000',
  examples: [
    {
      id: '550e8400-e29b-41d4-a716-446655440048',
      problemId: '550e8400-e29b-41d4-a716-446655440047',
      input: '4 9\n2 7 11 15',
      output: '0 1',
      explanation: 'The elements at indices 0 and 1 sum to 9.',
      order: 0,
      createdAt: '2026-12-21T00:00:00.000Z',
      updatedAt: '2026-12-21T00:00:00.000Z',
    },
  ],
  tags: [
    {
      problemId: '550e8400-e29b-41d4-a716-446655440047',
      tagId: '550e8400-e29b-41d4-a716-446655440050',
      tag: {
        id: '550e8400-e29b-41d4-a716-446655440050',
        name: 'Arrays',
        slug: 'arrays',
        createdAt: '2026-12-21T00:00:00.000Z',
        updatedAt: '2026-12-21T00:00:00.000Z',
      },
    },
    {
      problemId: '550e8400-e29b-41d4-a716-446655440047',
      tagId: '550e8400-e29b-41d4-a716-446655440051',
      tag: {
        id: '550e8400-e29b-41d4-a716-446655440051',
        name: 'Hashing',
        slug: 'hashing',
        createdAt: '2026-12-21T00:00:00.000Z',
        updatedAt: '2026-12-21T00:00:00.000Z',
      },
    },
  ],
  publishedAt: '2026-12-21T00:00:00.000Z',
  createdAt: '2026-12-21T00:00:00.000Z',
  updatedAt: '2026-12-21T00:00:00.000Z',
};

export const mockDailyChallengeStreak: Streak = {
  currentStreak: 5,
  longestStreak: 7,
  problemsSolved: 12,
  week: [
    { day: 'MON', isSolved: true },
    { day: 'TUE', isSolved: true },
    { day: 'WED', isSolved: true },
    { day: 'THU', isSolved: true },
    { day: 'FRI', isSolved: true },
    { day: 'SAT', isSolved: false },
    { day: 'SUN', isSolved: false },
  ],
  lastSolvedAt: '2026-12-18T10:00:00Z',
};

export const mockTopSolvers: TopSolver[] = [
  {
    id: '550e8400-e29b-41d4-a716-446655440001',
    rank: 1,
    fullName: 'Aanya Sharma',
    avatarUrl: null,
    rollNumber: 'CS25B001',
    timeTakenSeconds: 272,
    status: 'SOLVED',
  },
  {
    id: '550e8400-e29b-41d4-a716-446655440002',
    rank: 2,
    fullName: 'Rohan Mehta',
    avatarUrl: null,
    rollNumber: 'CS25B002',
    timeTakenSeconds: 318,
    status: 'SOLVED',
  },
  {
    id: '550e8400-e29b-41d4-a716-446655440003',
    rank: 3,
    fullName: 'Sneha Patel',
    avatarUrl: null,
    rollNumber: 'CS25B003',
    timeTakenSeconds: 401,
    status: 'SOLVED',
  },
  {
    id: '550e8400-e29b-41d4-a716-446655440004',
    rank: 4,
    fullName: 'Arjun Das',
    avatarUrl: null,
    rollNumber: 'CS25B004',
    timeTakenSeconds: 492,
    status: 'SOLVED',
  },
  {
    id: '550e8400-e29b-41d4-a716-446655440005',
    rank: 5,
    fullName: 'Meera Nair',
    avatarUrl: null,
    rollNumber: 'CS25B005',
    timeTakenSeconds: 567,
    status: 'SOLVED',
  },
];
