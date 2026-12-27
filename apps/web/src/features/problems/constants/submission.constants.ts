import type { ExecutionRequest } from '@pundit/contracts/judge';

import type { SubmissionHistoryItem } from '@pundit/contracts';

type SubmissionStatus = SubmissionHistoryItem['status'];

export const SUBMISSION_STATUS_LABELS: Record<SubmissionStatus, string> = {
  QUEUED: 'Queued',
  PROCESSING: 'Running',
  ACCEPTED: 'Accepted',
  WRONG_ANSWER: 'Wrong answer',
  TIME_LIMIT_EXCEEDED: 'Time limit exceeded',
  MEMORY_LIMIT_EXCEEDED: 'Memory limit exceeded',
  COMPILATION_ERROR: 'Compilation error',
  RUNTIME_ERROR: 'Runtime error',
  INTERNAL_ERROR: 'Judge error',
};

export const SUBMISSION_STATUS_CLASSES: Record<SubmissionStatus, string> = {
  QUEUED: 'bg-muted text-muted-foreground',
  PROCESSING: 'bg-muted text-muted-foreground',
  ACCEPTED: 'bg-emerald-500/10 text-emerald-700',
  WRONG_ANSWER: 'bg-rose-500/10 text-rose-700',
  TIME_LIMIT_EXCEEDED: 'bg-amber-500/15 text-amber-800',
  MEMORY_LIMIT_EXCEEDED: 'bg-amber-500/15 text-amber-800',
  COMPILATION_ERROR: 'bg-rose-500/10 text-rose-700',
  RUNTIME_ERROR: 'bg-rose-500/10 text-rose-700',
  INTERNAL_ERROR: 'bg-muted text-muted-foreground',
};

export const SUBMISSION_MODE_LABELS: Record<SubmissionHistoryItem['mode'], string> = {
  TEST: 'Test run',
  SUBMIT: 'Submission',
};

export const RUN_SUCCESS_LABEL = 'Ran successfully';

export const EMPTY_OUTPUT_LABEL = 'No output';

export const RUN_SIGN_IN_TITLE = 'Log in to run your code';

export const RUN_SIGN_IN_DESCRIPTION =
  'Your code stays here and will be waiting when you come back.';

export const LANGUAGE_LABELS: Record<ExecutionRequest['language'], string> = {
  c: 'C',
  cpp: 'C++',
  java: 'Java',
  python: 'Python',
};

export const DEFAULT_LANGUAGE: ExecutionRequest['language'] = 'java';

export const LANGUAGE_STORAGE_KEY = 'pundit:editor-language';

export const MISSING_METRIC_LABEL = '—';

export const SUBMITTED_AT_FORMAT: Intl.DateTimeFormatOptions = {
  dateStyle: 'medium',
  timeStyle: 'short',
};

export const CODE_DRAFT_KEY_PREFIX = 'pundit:code-draft:';
