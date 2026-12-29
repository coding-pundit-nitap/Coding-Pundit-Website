import { describe, expect, it } from 'vitest';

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
});
