import { JUDGE_OUTAGE_MESSAGE } from '../../constants/problem.constants';
import { RUN_SUCCESS_LABEL } from '../../constants/submission.constants';
import { formatExecutionTime, formatMemory } from '../../lib/format-submission';
import { CodeOutput } from '../CodeOutput';
import { SubmissionStatusBadge } from '../SubmissionStatusBadge';

import type { RunResultProps } from './RunResult.interface';

export function RunResult({ result }: RunResultProps) {
  return (
    <div className="border-border space-y-4 rounded-xl border p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <SubmissionStatusBadge status={result.status} acceptedLabel={RUN_SUCCESS_LABEL} />
        <p className="text-muted-foreground text-xs tabular-nums">
          {formatExecutionTime(result.executionTimeMs)} · {formatMemory(result.memoryUsedKB)}
        </p>
      </div>

      {result.status === 'internal_error' && (
        <p className="text-muted-foreground text-sm">{JUDGE_OUTAGE_MESSAGE}</p>
      )}

      <CodeOutput label="Output" value={result.stdout} />
      <CodeOutput label="Error" value={result.stderr} />
      <CodeOutput label="Compiler message" value={result.compileOutput} />
    </div>
  );
}
