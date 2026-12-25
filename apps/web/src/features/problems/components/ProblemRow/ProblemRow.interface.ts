import type { ReactNode } from 'react';

import type { ProblemProgress } from '../../api/problem-progress.api';
import type { Problem } from '../../interfaces/problem.interface';

export interface ProblemRowProps {
  problem: Pick<Problem, 'slug' | 'title' | 'difficulty'>;
  detail: string;
  status?: ProblemProgress['status'];
  action?: ReactNode;
}
