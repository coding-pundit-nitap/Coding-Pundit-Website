import { z } from 'zod';

import { problemDifficultySchema } from '../../problems/schemas/problem.schema';

export const dailyChallengeSchema = z.object({
  number: z.number().int().positive(),
  slug: z.string(),
  title: z.string(),
  difficulty: problemDifficultySchema,
  topics: z.array(z.string()),
  summary: z.string(),
  estimatedMinutes: z.number().int().positive(),
  solvedCount: z.number().int().nonnegative(),
  resetsAt: z.string().datetime(),
});

export const dailyChallengeResponseSchema = z.object({ data: dailyChallengeSchema });

export const scheduleDailyChallengeSchema = z.object({
  date: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'Date must use YYYY-MM-DD format')
    .refine((value) => {
      const parsed = new Date(`${value}T00:00:00.000Z`);
      return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
    }, 'Date must be a valid calendar date'),
  problemId: z.uuid(),
});
