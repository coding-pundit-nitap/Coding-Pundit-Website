'use client';

import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';

import type { SubmissionExecutionResponse } from '@pundit/contracts';
import {
  type ExecutionRequest,
  type ExecutionResult,
  SUPPORTED_LANGUAGES,
} from '@pundit/contracts/judge';
import { Button, Select } from '@pundit/ui';

import { SignInPrompt } from '@/features/auth';
import {
  describeApiError,
  executeSubmission,
  formatExecutionTime,
  formatMemory,
  LANGUAGE_LABELS,
  RUN_SIGN_IN_DESCRIPTION,
  RUN_SIGN_IN_TITLE,
  runCode,
  STARTER_CODE,
  RunResult,
  useCodeDraft,
  useEditorLanguage,
} from '@/features/problems';
import { ApiRequestError } from '@/lib/api';

import { DailyChallengeBanner } from './DailyChallengeBanner';
import { DailyChallengeSuccess } from './DailyChallengeSuccess';
import {
  EDITOR_ACTIONS,
  EDITOR_HEIGHT,
  EDITOR_RESET_CONFIRMATION,
  EDITOR_RESET_LABEL,
  EXECUTION_ERROR,
  LANGUAGE_FIELD_LABEL,
} from './ProblemEditor.constants';
import type { ProblemEditorProps } from './ProblemEditor.interface';
import { SubmissionResult } from './SubmissionResult';

const MonacoEditor = dynamic(() => import('@monaco-editor/react'), {
  ssr: false,
  loading: () => (
    <div className="bg-muted text-muted-foreground flex h-[420px] items-center justify-center rounded-lg text-sm">
      Loading code editor…
    </div>
  ),
});

export function ProblemEditor({
  problemId,
  timeLimitMs,
  memoryLimitKB,
  dailyChallenge,
}: ProblemEditorProps) {
  const { language, changeLanguage } = useEditorLanguage();
  const starterCode = STARTER_CODE[language];
  const { code, changeCode, isChanged } = useCodeDraft(`${problemId}:${language}`, starterCode);
  const [stdin, setStdin] = useState('');
  const [result, setResult] = useState<SubmissionExecutionResponse | null>(null);
  const [runResult, setRunResult] = useState<ExecutionResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [needsSignIn, setNeedsSignIn] = useState(false);
  const [pendingMode, setPendingMode] = useState<ExecutionRequest['mode'] | null>(null);
  const outcomeRef = useRef<HTMLDivElement>(null);

  const hasOutcome = Boolean(result || runResult || error || needsSignIn);

  useEffect(() => {
    if (hasOutcome) outcomeRef.current?.scrollIntoView({ block: 'nearest' });
  }, [hasOutcome]);

  async function handleExecute(mode: ExecutionRequest['mode']) {
    setPendingMode(mode);
    setError(null);
    setNeedsSignIn(false);
    setResult(null);
    setRunResult(null);

    try {
      if (mode === 'run') {
        setRunResult(await runCode({ language, mode, sourceCode: code, stdin }));
      } else {
        setResult(
          await executeSubmission({
            language,
            mode,
            sourceCode: code,
            problemId,
            stdin: '',
          }),
        );
      }
    } catch (executionError) {
      if (executionError instanceof ApiRequestError && executionError.status === 401) {
        setNeedsSignIn(true);
      } else {
        setError(describeApiError(executionError, EXECUTION_ERROR));
      }
    } finally {
      setPendingMode(null);
    }
  }

  function handleReset() {
    if (window.confirm(EDITOR_RESET_CONFIRMATION)) changeCode(starterCode);
  }

  return (
    <section className="border-border bg-card mt-10 rounded-2xl border p-4 sm:p-6">
      {dailyChallenge && <DailyChallengeBanner challenge={dailyChallenge} />}

      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-foreground text-xl font-semibold">Code Editor</h2>
          <p className="text-muted-foreground mt-1 text-xs">
            Time limit {formatExecutionTime(timeLimitMs)} · Memory limit{' '}
            {formatMemory(memoryLimitKB)}
          </p>
        </div>

        <div className="flex items-center gap-2">
          {isChanged && (
            <Button variant="ghost" size="sm" onClick={handleReset}>
              {EDITOR_RESET_LABEL}
            </Button>
          )}
          <Select
            aria-label={LANGUAGE_FIELD_LABEL}
            value={language}
            disabled={pendingMode !== null}
            onChange={(event) => changeLanguage(event.target.value)}
            className="w-32"
          >
            {SUPPORTED_LANGUAGES.map((option) => (
              <option key={option} value={option}>
                {LANGUAGE_LABELS[option]}
              </option>
            ))}
          </Select>
        </div>
      </div>

      <div className="border-border overflow-hidden rounded-lg border">
        <MonacoEditor
          height={EDITOR_HEIGHT}
          language={language}
          theme="vs-dark"
          value={code}
          onChange={(value) => changeCode(value ?? '')}
          options={{
            minimap: { enabled: false },
            fontSize: 14,
            tabSize: 4,
            automaticLayout: true,
            scrollBeyondLastLine: false,
            padding: { top: 16 },
          }}
        />
      </div>

      <div className="mt-5 space-y-2">
        <label htmlFor="custom-stdin" className="text-foreground text-sm font-medium">
          Custom Input (stdin)
        </label>
        <textarea
          id="custom-stdin"
          value={stdin}
          onChange={(event) => setStdin(event.target.value)}
          placeholder="Enter input for your program..."
          rows={4}
          maxLength={10000}
          className="border-border bg-background text-foreground placeholder:text-muted-foreground focus:ring-ring w-full resize-y rounded-lg border p-3 font-mono text-sm outline-none focus:ring-2"
        />
      </div>

      <div className="mt-4 flex flex-wrap gap-3">
        {EDITOR_ACTIONS.map(({ mode, label, pendingLabel, variant }) => (
          <Button
            key={mode}
            variant={variant}
            disabled={pendingMode !== null || !code.trim()}
            onClick={() => handleExecute(mode)}
          >
            {pendingMode === mode ? pendingLabel : label}
          </Button>
        ))}
      </div>

      <div ref={outcomeRef} role="status" className="mt-6 space-y-6 empty:hidden">
        {error && (
          <p className="bg-destructive/10 text-destructive rounded-xl p-4 text-sm">{error}</p>
        )}
        {needsSignIn && (
          <SignInPrompt title={RUN_SIGN_IN_TITLE} description={RUN_SIGN_IN_DESCRIPTION} />
        )}
        {runResult && <RunResult result={runResult} />}
        {dailyChallenge && result?.mode === 'SUBMIT' && result.status === 'accepted' && (
          <DailyChallengeSuccess />
        )}
        {result && <SubmissionResult result={result} />}
      </div>
    </section>
  );
}
