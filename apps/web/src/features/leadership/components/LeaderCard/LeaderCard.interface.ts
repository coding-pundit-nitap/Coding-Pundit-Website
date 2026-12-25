import type { Leader } from '../../interfaces/leader.interface';

export interface LeaderCardProps {
  leader: Leader;
  roleLabel: string;
  duty: string;
  tone?: 'default' | 'inverted';
}
