import { describe, expect, it } from 'vitest';

import { getDailyChallengeDateInfo, parseIstDateKey } from './daily-challenge-date';

describe('Daily challenge IST date', () => {
  it('keeps the previous IST day immediately before midnight', () => {
    const result = getDailyChallengeDateInfo(new Date('2026-12-26T18:29:59.999Z'));

    expect(result.dateKey.toISOString()).toBe('2026-12-26T00:00:00.000Z');
    expect(result.startAt.toISOString()).toBe('2026-12-25T18:30:00.000Z');
    expect(result.endAt.toISOString()).toBe('2026-12-26T18:30:00.000Z');
  });

  it('switches to the next IST day exactly at midnight', () => {
    const result = getDailyChallengeDateInfo(new Date('2026-12-26T18:30:00.000Z'));

    expect(result.dateKey.toISOString()).toBe('2026-12-27T00:00:00.000Z');
    expect(result.startAt.toISOString()).toBe('2026-12-26T18:30:00.000Z');
    expect(result.endAt.toISOString()).toBe('2026-12-27T18:30:00.000Z');
    expect(result.resetsAt).toBe('2026-12-27T18:30:00.000Z');
  });

  it('parses an IST calendar date as a UTC date key', () => {
    expect(parseIstDateKey('2026-12-27').toISOString()).toBe('2026-12-27T00:00:00.000Z');
  });
});
