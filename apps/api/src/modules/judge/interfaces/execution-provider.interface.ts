import type { ExecutionRequest, ExecutionResult } from '@pundit/contracts/judge';

export interface ExecutionProvider {
  execute(request: ExecutionRequest): Promise<ExecutionResult>;
}
