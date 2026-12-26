import type { DailyChallenge, SubmissionExecutionResponse } from '@pundit/contracts';

export interface ProblemEditorProps {
  problemId: string;
  timeLimitMs: number;
  memoryLimitKB: number;
  dailyChallenge: DailyChallenge | null;
}

export interface DailyChallengeBannerProps {
  challenge: DailyChallenge;
}

export interface SubmissionResultProps {
  result: SubmissionExecutionResponse;
}

export interface MetricProps {
  label: string;
  value: string;
}
