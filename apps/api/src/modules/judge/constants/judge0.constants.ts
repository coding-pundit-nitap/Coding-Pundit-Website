import type { ExecutionRequest } from '@pundit/contracts/judge';

interface Judge0Language {
  id: number;
  compilerOptions?: string;
}

export const JUDGE0_LANGUAGES: Record<ExecutionRequest['language'], Judge0Language> = {
  c: { id: 50, compilerOptions: '-lm' },
  cpp: { id: 54, compilerOptions: '-std=c++17' },
  java: { id: 62 },
  python: { id: 71 },
};

export const JUDGE0_REQUEST_TIMEOUT_MS = 5_000;
