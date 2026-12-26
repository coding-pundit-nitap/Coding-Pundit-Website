'use client';

import { Check, Copy, Maximize2, Minimize2 } from 'lucide-react';
import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';

import { Button, cn } from '@pundit/ui';

import { formatLanguage } from '@/features/problems';

import {
  EDITOR_LANGUAGES,
  SUBMISSION_CODE_HEADING,
  SUBMISSION_CODE_HEIGHT,
  SUBMISSION_COPIED_MS,
} from './SubmissionDetailSection.constants';
import type { SubmissionPartProps } from './SubmissionDetailSection.interface';

const MonacoEditor = dynamic(() => import('@monaco-editor/react'), {
  ssr: false,
  loading: () => (
    <div className="bg-muted text-muted-foreground flex h-[520px] items-center justify-center text-sm">
      Loading code…
    </div>
  ),
});

export function SubmissionCode({ submission }: SubmissionPartProps) {
  const [isCopied, setIsCopied] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    if (!isFullscreen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsFullscreen(false);
    };

    window.addEventListener('keydown', closeOnEscape);

    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [isFullscreen]);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(submission.sourceCode);
      setIsCopied(true);
      window.setTimeout(() => setIsCopied(false), SUBMISSION_COPIED_MS);
    } catch {
      setIsCopied(false);
    }
  }

  return (
    <section
      aria-labelledby="submission-code-title"
      className={cn(
        'border-border overflow-hidden border',
        isFullscreen ? 'bg-background fixed inset-0 z-50 flex flex-col' : 'rounded-card mt-8',
      )}
    >
      <div className="border-border bg-card flex flex-wrap items-center justify-between gap-3 border-b px-5 py-4">
        <div>
          <h2 id="submission-code-title" className="text-foreground font-semibold">
            {SUBMISSION_CODE_HEADING}
          </h2>
          <p className="text-muted-foreground mt-1 text-xs">
            {formatLanguage(submission.language)} · Read only
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={handleCopy}>
            {isCopied ? <Check /> : <Copy />}
            {isCopied ? 'Copied' : 'Copy code'}
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsFullscreen((current) => !current)}
          >
            {isFullscreen ? <Minimize2 /> : <Maximize2 />}
            {isFullscreen ? 'Exit full screen' : 'Full screen'}
          </Button>
        </div>
      </div>

      <div className={isFullscreen ? 'min-h-0 flex-1' : 'bg-card'}>
        <MonacoEditor
          height={isFullscreen ? '100%' : SUBMISSION_CODE_HEIGHT}
          language={EDITOR_LANGUAGES[submission.language.toLowerCase()] ?? 'plaintext'}
          theme="vs-dark"
          value={submission.sourceCode}
          options={{
            readOnly: true,
            domReadOnly: true,
            minimap: { enabled: false },
            fontSize: 14,
            tabSize: 4,
            automaticLayout: true,
            scrollBeyondLastLine: false,
            padding: { top: 16, bottom: 16 },
          }}
        />
      </div>
    </section>
  );
}
