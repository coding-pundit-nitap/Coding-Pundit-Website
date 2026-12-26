import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

import { buttonVariants } from '@pundit/ui';

import {
  formatExecutionTime,
  formatMemory,
  JUDGE_OUTAGE_MESSAGE,
  SubmissionStatusBadge,
} from '@/features/problems';

import { Metric } from './Metric';
import { NEXT_PROBLEM_LABEL } from './ProblemEditor.constants';
import type { SubmissionResultProps } from './ProblemEditor.interface';

export function SubmissionResult({ result }: SubmissionResultProps) {
  const isSolved = result.mode === 'SUBMIT' && result.status === 'accepted';

  return (
    <div className="border-border space-y-4 rounded-xl border p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <SubmissionStatusBadge status={result.status} />
        {isSolved && (
          <Link href="/practice" className={buttonVariants({ variant: 'outline', size: 'sm' })}>
            {NEXT_PROBLEM_LABEL}
            <ArrowRight />
          </Link>
        )}
      </div>

      {result.status === 'internal_error' && (
        <p className="text-muted-foreground text-sm">{JUDGE_OUTAGE_MESSAGE}</p>
      )}

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Metric label="Passed" value={`${result.passedTestCases}/${result.totalTestCases}`} />
        <Metric label="Points" value={`${result.pointsEarned}/${result.totalPoints}`} />
        <Metric label="Time" value={formatExecutionTime(result.executionTimeMs)} />
        <Metric label="Memory" value={formatMemory(result.memoryUsedKB)} />
      </div>

      <ul className="space-y-3">
        {result.results.map((item) => (
          <li key={item.testCaseOrder} className="bg-muted rounded-lg p-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-foreground text-sm font-medium">
                Test case {item.testCaseOrder + 1}
                {item.isHidden && ' (Hidden)'}
              </span>
              <SubmissionStatusBadge status={item.status} />
            </div>

            {(item.compileOutput || (!item.isHidden && (item.stderr || item.stdout !== null))) && (
              <pre className="text-muted-foreground mt-3 overflow-x-auto whitespace-pre-wrap text-xs">
                {item.compileOutput || item.stderr || item.stdout || 'No output'}
              </pre>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
