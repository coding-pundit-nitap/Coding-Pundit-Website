import type { SubmissionHistoryItem, SubmissionStats } from '@pundit/contracts';

export interface SubmissionStatCardsProps {
  stats: SubmissionStats | null;
}

export interface SubmissionRowProps {
  submission: SubmissionHistoryItem;
}
