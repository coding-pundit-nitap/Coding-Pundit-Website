import type { ExecutionResult } from '@pundit/contracts/judge';

import type { SUBMISSION_STATUS_LABELS } from '../../constants/submission.constants';

export interface SubmissionStatusBadgeProps {
  status: keyof typeof SUBMISSION_STATUS_LABELS | ExecutionResult['status'];
  acceptedLabel?: string;
}
