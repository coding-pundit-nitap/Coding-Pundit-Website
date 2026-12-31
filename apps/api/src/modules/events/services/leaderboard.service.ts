import { leaderboardEntrySchema, type LeaderboardEntryOutput } from '@pundit/contracts';

import { findPublishedEventResults } from '../repositories/event.repository';

export interface RawEventResultRow {
  participantName: string;
  rollNumber: string;
  score: number;
}

export function buildLeaderboard(rows: RawEventResultRow[]): LeaderboardEntryOutput[] {
  const aggregated = new Map<
    string,
    { participantName: string; rollNumber: string; score: number }
  >();

  for (const row of rows) {
    const normalizedRollNumber = row.rollNumber.trim().toUpperCase();
    const existing = aggregated.get(normalizedRollNumber);

    if (existing) {
      existing.score += row.score;
    } else {
      aggregated.set(normalizedRollNumber, {
        participantName: row.participantName.trim(),
        rollNumber: normalizedRollNumber,
        score: row.score,
      });
    }
  }

  const sorted = [...aggregated.values()].sort(
    (a, b) => b.score - a.score || a.rollNumber.localeCompare(b.rollNumber),
  );

  let currentRank = 0;
  let previousScore: number | null = null;

  return sorted.map((entry, index) => {
    if (previousScore === null || entry.score !== previousScore) {
      currentRank = index + 1;
      previousScore = entry.score;
    }

    return leaderboardEntrySchema.parse({
      id: entry.rollNumber,
      rank: currentRank,
      participantName: entry.participantName,
      rollNumber: entry.rollNumber,
      score: entry.score,
    });
  });
}

export async function getLeaderboard(): Promise<LeaderboardEntryOutput[]> {
  const rows = await findPublishedEventResults();

  return buildLeaderboard(rows);
}
