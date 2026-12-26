import { cn } from '@pundit/ui';

import {
  SUBMISSION_STATUS_CLASSES,
  SUBMISSION_STATUS_LABELS,
} from '../../constants/submission.constants';

import type { SubmissionStatusBadgeProps } from './SubmissionStatusBadge.interface';

export function SubmissionStatusBadge({ status, acceptedLabel }: SubmissionStatusBadgeProps) {
  const key = status.toUpperCase() as Uppercase<typeof status>;

  return (
    <span
      className={cn(
        'w-fit shrink-0 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-medium',
        SUBMISSION_STATUS_CLASSES[key],
      )}
    >
      {(key === 'ACCEPTED' && acceptedLabel) || SUBMISSION_STATUS_LABELS[key]}
    </span>
  );
}
