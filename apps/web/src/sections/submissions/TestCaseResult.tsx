import { EyeOff } from 'lucide-react';

import { formatExecutionTime, formatMemory, SubmissionStatusBadge } from '@/features/problems';

import {
  SUBMISSION_HIDDEN_MESSAGE,
  SUBMISSION_NO_OUTPUT_MESSAGE,
} from './SubmissionDetailSection.constants';
import type { TestCaseResultProps } from './SubmissionDetailSection.interface';

export function TestCaseResult({ result }: TestCaseResultProps) {
  const outputs = [
    { label: 'Output', value: result.stdout, isError: false },
    { label: 'Error', value: result.stderr, isError: true },
    { label: 'Compiler message', value: result.compileOutput, isError: true },
  ].filter(({ value }) => value);

  return (
    <li className="flex flex-col gap-3 p-5 sm:flex-row sm:items-start sm:justify-between">
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="text-foreground text-sm font-medium">
            Test case {result.testCaseOrder + 1}
          </h3>
          <SubmissionStatusBadge status={result.status} />
          {result.isHidden && (
            <span className="text-muted-foreground inline-flex items-center gap-1 text-xs">
              <EyeOff aria-hidden="true" className="size-3" />
              Hidden
            </span>
          )}
        </div>

        {result.isHidden && !result.compileOutput ? (
          <p className="text-muted-foreground mt-2 text-xs">{SUBMISSION_HIDDEN_MESSAGE}</p>
        ) : outputs.length === 0 ? (
          <p className="text-muted-foreground mt-2 text-xs">{SUBMISSION_NO_OUTPUT_MESSAGE}</p>
        ) : (
          <dl className="mt-3 space-y-2">
            {outputs.map(({ label, value, isError }) => (
              <div key={label}>
                <dt
                  className={isError ? 'text-destructive text-xs' : 'text-muted-foreground text-xs'}
                >
                  {label}
                </dt>
                <dd>
                  <pre className="bg-muted mt-1 overflow-x-auto rounded-lg p-3 text-xs">
                    {value}
                  </pre>
                </dd>
              </div>
            ))}
          </dl>
        )}
      </div>

      <p className="text-muted-foreground flex shrink-0 gap-3 text-xs tabular-nums">
        <span>{formatExecutionTime(result.executionTimeMs)}</span>
        <span>{formatMemory(result.memoryUsedKB)}</span>
        <span>
          {result.status === 'ACCEPTED' ? result.points : 0}/{result.points} pts
        </span>
      </p>
    </li>
  );
}
