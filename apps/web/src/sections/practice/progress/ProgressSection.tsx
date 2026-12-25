'use client';

import { ArrowRight, Code2 } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';

import { Button, buttonVariants, EmptyState } from '@pundit/ui';

import { ContentColumn } from '@/components';
import { getActiveSession, SignInPrompt } from '@/features/auth';
import { getUserProblemProgress, ProblemRow } from '@/features/problems';
import type { ProblemProgress } from '@/features/problems';

import {
  getAttemptsText,
  PROGRESS_ATTEMPTED_LABEL,
  PROGRESS_DESCRIPTION,
  PROGRESS_EMPTY_DESCRIPTION,
  PROGRESS_EMPTY_TITLE,
  PROGRESS_GUEST_DESCRIPTION,
  PROGRESS_GUEST_TITLE,
  PROGRESS_LOAD_ERROR,
  PROGRESS_RETRY_LABEL,
  PROGRESS_SOLVED_LABEL,
  PROGRESS_START_LABEL,
  PROGRESS_TITLE,
} from './ProgressSection.constants';

export function ProgressSection() {
  const [items, setItems] = useState<ProblemProgress[] | null>(null);
  const [isGuest, setIsGuest] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [retryKey, setRetryKey] = useState(0);

  useEffect(() => {
    let active = true;

    async function loadProgress() {
      try {
        const session = await getActiveSession();
        const progress = session ? await getUserProblemProgress() : [];

        if (!active) return;
        setIsGuest(!session);
        setItems(progress);
        setHasError(false);
      } catch {
        if (active) setHasError(true);
      }
    }

    void loadProgress();

    return () => {
      active = false;
    };
  }, [retryKey]);

  if (isGuest) {
    return (
      <ContentColumn className="py-10 sm:py-12">
        <SignInPrompt title={PROGRESS_GUEST_TITLE} description={PROGRESS_GUEST_DESCRIPTION} />
      </ContentColumn>
    );
  }

  const solvedCount = items?.filter(({ status }) => status === 'SOLVED').length ?? 0;
  const counts = [
    { label: PROGRESS_SOLVED_LABEL, value: solvedCount },
    { label: PROGRESS_ATTEMPTED_LABEL, value: (items?.length ?? 0) - solvedCount },
  ];

  return (
    <ContentColumn className="space-y-6 py-10 sm:py-12">
      <div>
        <h2 className="text-foreground text-xl font-semibold">{PROGRESS_TITLE}</h2>
        <p className="text-muted-foreground mt-1 text-sm">{PROGRESS_DESCRIPTION}</p>
      </div>

      {hasError ? (
        <div role="alert" className="space-y-4">
          <p className="text-destructive text-sm">{PROGRESS_LOAD_ERROR}</p>
          <Button variant="outline" size="sm" onClick={() => setRetryKey((key) => key + 1)}>
            {PROGRESS_RETRY_LABEL}
          </Button>
        </div>
      ) : !items ? (
        <div aria-hidden="true" className="bg-muted rounded-card h-80 motion-safe:animate-pulse" />
      ) : items.length === 0 ? (
        <>
          <EmptyState
            icon={<Code2 />}
            title={PROGRESS_EMPTY_TITLE}
            description={PROGRESS_EMPTY_DESCRIPTION}
          />
          <div className="text-center">
            <Link href="/practice" className={buttonVariants()}>
              {PROGRESS_START_LABEL}
              <ArrowRight />
            </Link>
          </div>
        </>
      ) : (
        <>
          <dl className="grid grid-cols-2 gap-3">
            {counts.map(({ label, value }) => (
              <div key={label} className="border-border bg-card rounded-card border p-5">
                <dt className="text-muted-foreground text-sm font-medium">{label}</dt>
                <dd className="font-display text-foreground mt-2 text-3xl font-semibold tabular-nums">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
          <ul className="border-border bg-card divide-border rounded-card divide-y overflow-hidden border">
            {items.map(({ problem, status, attemptsCount }) => (
              <ProblemRow
                key={problem.id}
                problem={problem}
                detail={getAttemptsText(attemptsCount)}
                status={status}
              />
            ))}
          </ul>
        </>
      )}
    </ContentColumn>
  );
}
