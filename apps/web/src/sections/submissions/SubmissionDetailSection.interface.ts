import type { SubmissionDetail } from '@pundit/contracts';

export interface SubmissionPartProps {
  submission: SubmissionDetail;
}

export interface TestCaseResultProps {
  result: SubmissionDetail['results'][number];
}
