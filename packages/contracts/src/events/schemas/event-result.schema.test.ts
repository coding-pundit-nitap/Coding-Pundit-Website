import { describe, expect, it } from 'vitest';

import { MAX_EVENT_RESULT_SCORE } from '../constants';
import { submitEventResultsSchema } from './event-result.schema';

describe('submitEventResultsSchema', () => {
  it('normalizes lowercase roll numbers to uppercase', () => {
    const parsed = submitEventResultsSchema.parse({
      results: [{ participantName: 'Ayushi Anand', rollNumber: 'cs24b029', score: 120 }],
    });

    expect(parsed.results[0]?.rollNumber).toBe('CS24B029');
  });

  it('rejects duplicate roll numbers regardless of casing', () => {
    const result = submitEventResultsSchema.safeParse({
      results: [
        { participantName: 'Student One', rollNumber: 'cs24b029', score: 100 },
        { participantName: 'Student One', rollNumber: 'CS24B029', score: 90 },
      ],
    });

    expect(result.success).toBe(false);
  });

  it('rejects invalid roll numbers and negative or non-integer scores', () => {
    expect(
      submitEventResultsSchema.safeParse({
        results: [{ participantName: 'Student One', rollNumber: 'INVALID', score: 100 }],
      }).success,
    ).toBe(false);

    expect(
      submitEventResultsSchema.safeParse({
        results: [{ participantName: 'Student One', rollNumber: 'CS24B029', score: -5 }],
      }).success,
    ).toBe(false);

    expect(
      submitEventResultsSchema.safeParse({
        results: [{ participantName: 'Student One', rollNumber: 'CS24B029', score: 10.5 }],
      }).success,
    ).toBe(false);
  });

  it('accepts valid scores up to the database maximum and rejects scores above it', () => {
    expect(
      submitEventResultsSchema.safeParse({
        results: [
          { participantName: 'Student One', rollNumber: 'CS24B029', score: 0 },
          { participantName: 'Student Two', rollNumber: 'EC24B010', score: MAX_EVENT_RESULT_SCORE },
        ],
      }).success,
    ).toBe(true);

    expect(
      submitEventResultsSchema.safeParse({
        results: [
          {
            participantName: 'Student One',
            rollNumber: 'CS24B029',
            score: MAX_EVENT_RESULT_SCORE + 1,
          },
        ],
      }).success,
    ).toBe(false);

    expect(
      submitEventResultsSchema.safeParse({
        results: [{ participantName: 'Student One', rollNumber: 'CS24B029', score: 3_000_000_000 }],
      }).success,
    ).toBe(false);
  });
});
