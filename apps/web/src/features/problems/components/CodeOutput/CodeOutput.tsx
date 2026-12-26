import { EMPTY_OUTPUT_LABEL } from '../../constants/submission.constants';

import type { CodeOutputProps } from './CodeOutput.interface';

export function CodeOutput({ label, value }: CodeOutputProps) {
  if (value === null) return null;

  return (
    <div className="space-y-2">
      <p className="text-foreground text-sm font-medium">{label}</p>
      <pre className="bg-muted text-muted-foreground min-h-10 overflow-x-auto whitespace-pre-wrap rounded-lg p-3 text-xs">
        {value || EMPTY_OUTPUT_LABEL}
      </pre>
    </div>
  );
}
