'use client';

import dynamic from 'next/dynamic';
import { useRef, useState } from 'react';

import type { ExecutionResult } from '@pundit/contracts/judge';
import { Button } from '@pundit/ui';

import { SignInPrompt } from '@/features/auth';
import {
  describeApiError,
  RUN_SIGN_IN_DESCRIPTION,
  RUN_SIGN_IN_TITLE,
  runCode,
  RunResult,
  useCodeDraft,
} from '@/features/problems';
import { ApiRequestError } from '@/lib/api';

import type { LearnCodeEditorProps } from './LessonSection.interface';
import { useNearViewport } from './use-near-viewport';

const MonacoEditor = dynamic(() => import('@monaco-editor/react'), {
  ssr: false,
  loading: () => <EditorPlaceholder />,
});

function EditorPlaceholder() {
  return (
    <div className="bg-muted text-muted-foreground flex h-[420px] items-center justify-center text-sm">
      Loading code editor…
    </div>
  );
}

export function LearnCodeEditor({ lessonSlug, starterCode }: LearnCodeEditorProps) {
  const editorRef = useRef<HTMLDivElement>(null);
  const isNear = useNearViewport(editorRef);
  const { code, changeCode, isChanged } = useCodeDraft(lessonSlug, starterCode);
  const [stdin, setStdin] = useState('');
  const [result, setResult] = useState<ExecutionResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [needsSignIn, setNeedsSignIn] = useState(false);
  const [isRunning, setIsRunning] = useState(false);

  async function handleRun() {
    setIsRunning(true);
    setError(null);
    setNeedsSignIn(false);
    setResult(null);

    try {
      setResult(await runCode({ language: 'java', mode: 'run', sourceCode: code, stdin }));
    } catch (runError) {
      if (runError instanceof ApiRequestError && runError.status === 401) {
        setNeedsSignIn(true);
      } else {
        setError(describeApiError(runError, 'Your code could not run. Please try again.'));
      }
    } finally {
      setIsRunning(false);
    }
  }

  function handleReset() {
    changeCode(starterCode);
    setStdin('');
    setResult(null);
    setError(null);
    setNeedsSignIn(false);
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">Try it yourself</h2>
          <p className="text-muted-foreground mt-1 text-sm">
            The code is ready. Press run, then change something and run it again.
          </p>
        </div>

        <span className="bg-primary/10 text-primary rounded-full px-3 py-1 text-xs font-medium">
          Java
        </span>
      </div>

      <div ref={editorRef} className="border-border overflow-hidden rounded-xl border">
        <div className="border-border bg-muted flex items-center justify-between border-b px-4 py-3">
          <span className="text-sm font-medium">Code Editor</span>
          <button
            type="button"
            onClick={handleReset}
            disabled={!isChanged}
            className="text-muted-foreground hover:text-foreground cursor-pointer text-sm transition-colors disabled:invisible"
          >
            Reset
          </button>
        </div>

        {isNear ? (
          <MonacoEditor
            height="420px"
            language="java"
            theme="vs-dark"
            value={code}
            onChange={(value) => changeCode(value ?? '')}
            options={{
              minimap: { enabled: false },
              fontSize: 14,
              automaticLayout: true,
              scrollBeyondLastLine: false,
              padding: { top: 16 },
              tabSize: 4,
            }}
          />
        ) : (
          <EditorPlaceholder />
        )}
      </div>

      <details>
        <summary className="text-muted-foreground hover:text-foreground cursor-pointer text-sm">
          My program needs input
        </summary>
        <textarea
          value={stdin}
          onChange={(event) => setStdin(event.target.value)}
          placeholder="Type the input here"
          aria-label="Program input"
          rows={3}
          maxLength={10000}
          className="border-border bg-background focus:border-primary mt-3 w-full resize-y rounded-xl border p-3 font-mono text-sm outline-none"
        />
      </details>

      <Button onClick={handleRun} disabled={isRunning || !code.trim()}>
        {isRunning ? 'Running…' : 'Run code'}
      </Button>

      <div role="status" className="empty:hidden">
        {error && (
          <p className="bg-destructive/10 text-destructive rounded-xl p-4 text-sm">{error}</p>
        )}
        {needsSignIn && (
          <SignInPrompt title={RUN_SIGN_IN_TITLE} description={RUN_SIGN_IN_DESCRIPTION} />
        )}
        {result && <RunResult result={result} />}
      </div>
    </div>
  );
}
