'use client';

import { Code2, RefreshCw } from 'lucide-react';
import { useEffect, useState } from 'react';

import type { SubmissionHistoryQuery, SubmissionStats } from '@pundit/contracts';
import { Button, cn, EmptyState, Select } from '@pundit/ui';

import { ContentColumn } from '@/components';
import { getActiveSession, SignInPrompt } from '@/features/auth';
import {
  getSubmissionHistory,
  getSubmissionStats,
  SUBMISSION_MODE_LABELS,
  SUBMISSION_STATUS_LABELS,
} from '@/features/problems';

import {
  SUBMISSIONS_ALL_MODES,
  SUBMISSIONS_ALL_STATUSES,
  SUBMISSIONS_EMPTY_DESCRIPTION,
  SUBMISSIONS_EMPTY_TITLE,
  SUBMISSIONS_HEADING,
  SUBMISSIONS_LOAD_ERROR,
  SUBMISSIONS_PAGE_SIZE,
  SUBMISSIONS_SIGN_IN_DESCRIPTION,
  SUBMISSIONS_SIGN_IN_TITLE,
} from './SubmissionHistorySection.constants';
import { SubmissionRow } from './SubmissionRow';
import { SubmissionStatCards } from './SubmissionStatCards';

type SubmissionPage = Awaited<ReturnType<typeof getSubmissionHistory>>;

export function SubmissionHistorySection() {
  const [isGuest, setIsGuest] = useState(false);
  const [history, setHistory] = useState<SubmissionPage | null>(null);
  const [stats, setStats] = useState<SubmissionStats | null>(null);
  const [filters, setFilters] = useState<Partial<SubmissionHistoryQuery>>({});
  const [page, setPage] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [retryKey, setRetryKey] = useState(0);

  useEffect(() => {
    let isCurrent = true;

    async function loadHistory() {
      setIsLoading(true);
      setHasError(false);

      try {
        const user = await getActiveSession();

        if (!isCurrent) return;

        setIsGuest(!user);

        if (!user) return;

        const [submissionPage, submissionStats] = await Promise.all([
          getSubmissionHistory({ ...filters, page, limit: SUBMISSIONS_PAGE_SIZE }),
          getSubmissionStats(),
        ]);

        if (!isCurrent) return;

        setHistory(submissionPage);
        setStats(submissionStats);
      } catch {
        if (isCurrent) setHasError(true);
      } finally {
        if (isCurrent) setIsLoading(false);
      }
    }

    void loadHistory();

    return () => {
      isCurrent = false;
    };
  }, [filters, page, retryKey]);

  function changeFilters(changes: Partial<SubmissionHistoryQuery>) {
    setFilters((current) => ({ ...current, ...changes }));
    setPage(1);
  }

  if (isGuest) {
    return (
      <ContentColumn className="py-10 sm:py-12">
        <SignInPrompt
          title={SUBMISSIONS_SIGN_IN_TITLE}
          description={SUBMISSIONS_SIGN_IN_DESCRIPTION}
        />
      </ContentColumn>
    );
  }

  const total = history?.pagination.total ?? 0;
  const totalPages = history?.pagination.totalPages ?? 1;

  return (
    <ContentColumn className="py-10 sm:py-12">
      <SubmissionStatCards stats={stats} />

      <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-foreground text-xl font-semibold tracking-tight">
            {SUBMISSIONS_HEADING}
          </h2>
          <p role="status" className="text-muted-foreground mt-1 min-h-5 text-sm">
            {history && !hasError && `${total} ${total === 1 ? 'attempt' : 'attempts'}`}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:w-[26rem]">
          <Select
            aria-label="Filter by result"
            value={filters.status ?? ''}
            onChange={(event) =>
              changeFilters({
                status: (event.target.value || undefined) as SubmissionHistoryQuery['status'],
              })
            }
          >
            <option value="">{SUBMISSIONS_ALL_STATUSES}</option>
            {Object.entries(SUBMISSION_STATUS_LABELS).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </Select>

          <Select
            aria-label="Filter by type"
            value={filters.mode ?? ''}
            onChange={(event) =>
              changeFilters({
                mode: (event.target.value || undefined) as SubmissionHistoryQuery['mode'],
              })
            }
          >
            <option value="">{SUBMISSIONS_ALL_MODES}</option>
            {Object.entries(SUBMISSION_MODE_LABELS).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </Select>
        </div>
      </div>

      {hasError ? (
        <div className="border-border bg-card rounded-card mt-5 border p-8 text-center">
          <p role="alert" className="text-destructive">
            {SUBMISSIONS_LOAD_ERROR}
          </p>
          <Button
            variant="outline"
            size="sm"
            className="mt-4"
            onClick={() => setRetryKey((current) => current + 1)}
          >
            <RefreshCw />
            Try again
          </Button>
        </div>
      ) : !history ? (
        <div
          aria-hidden="true"
          className="bg-muted rounded-card mt-5 h-96 motion-safe:animate-pulse"
        />
      ) : history.data.length === 0 ? (
        <EmptyState
          className="mt-5"
          icon={<Code2 />}
          title={SUBMISSIONS_EMPTY_TITLE}
          description={SUBMISSIONS_EMPTY_DESCRIPTION}
        />
      ) : (
        <div
          aria-busy={isLoading}
          className={cn(
            'border-border bg-card rounded-card mt-5 overflow-hidden border transition-opacity',
            isLoading && 'opacity-60',
          )}
        >
          <div
            aria-hidden="true"
            className="bg-muted/50 border-border text-muted-foreground hidden grid-cols-[minmax(0,1fr)_11rem_5rem_12rem] gap-4 border-b px-5 py-3 text-xs font-medium lg:grid"
          >
            <span>Problem</span>
            <span>Result</span>
            <span>Tests</span>
            <span className="text-right">Submitted</span>
          </div>
          <ul className="divide-border divide-y">
            {history.data.map((submission) => (
              <SubmissionRow key={submission.id} submission={submission} />
            ))}
          </ul>
        </div>
      )}

      {!hasError && totalPages > 1 && (
        <nav
          aria-label="Submission pages"
          className="mt-5 flex flex-wrap items-center justify-between gap-3"
        >
          <p className="text-muted-foreground text-sm">
            Page {page} of {totalPages}
          </p>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              disabled={isLoading || page <= 1}
              onClick={() => setPage((current) => current - 1)}
            >
              Previous
            </Button>
            <Button
              variant="outline"
              size="sm"
              disabled={isLoading || page >= totalPages}
              onClick={() => setPage((current) => current + 1)}
            >
              Next
            </Button>
          </div>
        </nav>
      )}
    </ContentColumn>
  );
}
