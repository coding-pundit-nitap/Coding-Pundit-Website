import type { z } from 'zod';

import type {
  eventResultEntryInputSchema,
  eventResultSchema,
  leaderboardEntrySchema,
  submitEventResultsSchema,
} from '../schemas';

export type EventResultEntryInput = z.infer<typeof eventResultEntryInputSchema>;
export type SubmitEventResultsInput = z.infer<typeof submitEventResultsSchema>;
export type EventResultOutput = z.infer<typeof eventResultSchema>;
export type LeaderboardEntryOutput = z.infer<typeof leaderboardEntrySchema>;
