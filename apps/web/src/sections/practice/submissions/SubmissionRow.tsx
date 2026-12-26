import Link from 'next/link';

import {
  DIFFICULTY_LABELS,
  formatExecutionTime,
  formatLanguage,
  formatMemory,
  formatSubmittedAt,
  SUBMISSION_MODE_LABELS,
  SubmissionStatusBadge,
} from '@/features/problems';

import type { SubmissionRowProps } from './SubmissionHistorySection.interface';

export function SubmissionRow({ submission }: SubmissionRowProps) {
  const { problem } = submission;

  return (
    <li className="hover:bg-muted/40 has-[a:focus-visible]:bg-muted/60 relative flex flex-col gap-2.5 px-4 py-4 transition-colors sm:px-5 lg:grid lg:grid-cols-[minmax(0,1fr)_11rem_5rem_12rem] lg:items-center lg:gap-4">
      <div className="min-w-0">
        <Link
          href={`/submissions/${submission.id}`}
          className="text-foreground hover:text-primary font-medium transition-colors after:absolute after:inset-0 focus-visible:outline-none"
        >
          {problem.title}
        </Link>
        <p className="text-muted-foreground mt-1 flex flex-wrap gap-x-2 text-xs">
          <span>
            {formatLanguage(submission.language)} · {DIFFICULTY_LABELS[problem.difficulty]} ·{' '}
            {SUBMISSION_MODE_LABELS[submission.mode]}
          </span>
          <Link
            href={`/practice/${problem.slug}`}
            className="text-primary relative z-10 font-medium underline-offset-4 hover:underline"
          >
            Open problem
          </Link>
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs lg:contents">
        <SubmissionStatusBadge status={submission.status} />
        <p className="text-foreground tabular-nums lg:text-sm">
          {submission.passedTestCases}/{submission.totalTestCases}
          <span className="lg:sr-only"> tests</span>
        </p>
        <div className="text-muted-foreground lg:text-right">
          <p>{formatSubmittedAt(submission.createdAt)}</p>
          <p className="mt-1 hidden lg:block">
            {formatExecutionTime(submission.executionTimeMs)} ·{' '}
            {formatMemory(submission.memoryUsedKB)}
          </p>
        </div>
      </div>
    </li>
  );
}
