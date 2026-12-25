import type { Leader } from './leader.interface';

export interface LeadershipTerm {
  session: string;
  president?: Leader;
  vicePresident?: Leader;
  secretary?: Leader;
}
