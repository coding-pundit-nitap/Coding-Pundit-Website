import { beforeEach, describe, expect, it, vi } from 'vitest';

import { findPublishedEventResults } from '../repositories/event.repository';

import { buildLeaderboard, getLeaderboard } from './leaderboard.service';

vi.mock('../repositories/event.repository', () => ({
  findPublishedEventResults: vi.fn(),
}));

describe('leaderboard service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('returns an empty array when there are no results', () => {
    expect(buildLeaderboard([])).toEqual([]);
  });

  it('aggregates scores across events, normalizes roll numbers, sorts descending, and assigns equal ranks for ties', () => {
    const result = buildLeaderboard([
      { participantName: 'Alice', rollNumber: 'cs24b001', score: 100 },
      { participantName: 'Alice', rollNumber: 'CS24B001', score: 50 },
      { participantName: 'Bob', rollNumber: 'EC24B002', score: 150 },
      { participantName: 'Charlie', rollNumber: 'ME24B003', score: 90 },
    ]);

    expect(result).toEqual([
      { id: 'CS24B001', rank: 1, participantName: 'Alice', rollNumber: 'CS24B001', score: 150 },
      { id: 'EC24B002', rank: 1, participantName: 'Bob', rollNumber: 'EC24B002', score: 150 },
      { id: 'ME24B003', rank: 3, participantName: 'Charlie', rollNumber: 'ME24B003', score: 90 },
    ]);
  });

  it('loads published event results from repository', async () => {
    vi.mocked(findPublishedEventResults).mockResolvedValue([
      { participantName: 'Riya', rollNumber: 'CS24B010', score: 200 },
    ]);

    const result = await getLeaderboard();

    expect(findPublishedEventResults).toHaveBeenCalledOnce();
    expect(result).toEqual([
      { id: 'CS24B010', rank: 1, participantName: 'Riya', rollNumber: 'CS24B010', score: 200 },
    ]);
  });
});
