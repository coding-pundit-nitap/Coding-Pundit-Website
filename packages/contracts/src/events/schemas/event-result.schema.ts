import { z } from 'zod';

import { fullNameSchema, rollNumberSchema } from '../../auth/schemas/student.schema';
import { MAX_EVENT_RESULT_SCORE } from '../constants';

const eventResultScoreSchema = z.number().int().nonnegative().max(MAX_EVENT_RESULT_SCORE);

export const eventResultEntryInputSchema = z.object({
  participantName: fullNameSchema,
  rollNumber: rollNumberSchema,
  score: eventResultScoreSchema,
});

export const submitEventResultsSchema = z
  .object({
    results: z.array(eventResultEntryInputSchema),
  })
  .refine(
    (data) => {
      const seen = new Set<string>();

      for (const entry of data.results) {
        if (seen.has(entry.rollNumber)) {
          return false;
        }
        seen.add(entry.rollNumber);
      }

      return true;
    },
    {
      message: 'Duplicate roll numbers are not allowed in event results',
      path: ['results'],
    },
  );

export const eventResultSchema = z.object({
  id: z.uuid(),
  eventId: z.uuid(),
  participantName: z.string(),
  rollNumber: rollNumberSchema,
  score: eventResultScoreSchema,
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
});

export const leaderboardEntrySchema = z.object({
  id: z.string(),
  rank: z.number().int().positive(),
  participantName: z.string(),
  rollNumber: rollNumberSchema,
  score: z.number().int().nonnegative(),
});
