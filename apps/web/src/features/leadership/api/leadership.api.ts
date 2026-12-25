import { facultyCoordinator, leadershipTerms } from '../data/leadership.data';
import type { Leader } from '../interfaces/leader.interface';
import type { LeadershipTerm } from '../interfaces/leadership-term.interface';

function getTermsNewestFirst(): LeadershipTerm[] {
  return [...leadershipTerms].sort((first, second) => second.session.localeCompare(first.session));
}

export async function getFacultyCoordinator(): Promise<Leader> {
  return facultyCoordinator;
}

export async function getCurrentLeadershipTerm(): Promise<LeadershipTerm | null> {
  return getTermsNewestFirst()[0] ?? null;
}

export async function getPastLeadershipTerms(): Promise<LeadershipTerm[]> {
  return getTermsNewestFirst().slice(1);
}
