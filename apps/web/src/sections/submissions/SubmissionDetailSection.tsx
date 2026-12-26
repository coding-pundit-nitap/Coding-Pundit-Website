'use client';

import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock3,
  Code2,
  HardDrive,
  XCircle,
} from 'lucide-react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';

import type { SubmissionDetail } from '@pundit/contracts';
import { buttonVariants } from '@pundit/ui';

import { ContentColumn, PageHeader } from '@/components';
import { getActiveSession, SignInPrompt } from '@/features/auth';
import {
  DIFFICULTY_LABELS,
  formatExecutionTime,
  formatLanguage,
  formatMemory,
  formatSubmittedAt,
  getSubmissionDetail,
  JUDGE_OUTAGE_MESSAGE,
  SUBMISSION_MODE_LABELS,
  SUBMISSION_STATUS_LABELS,
} from '@/features/problems';

import { SubmissionCode } from './SubmissionCode';
import {
  SUBMISSION_HISTORY_HREF,
  SUBMISSION_HISTORY_LINK,
  SUBMISSION_LOAD_ERROR,
  SUBMISSION_LOADING_MESSAGE,
  SUBMISSION_PROBLEM_LINK,
  SUBMISSION_RESULTS_HEADING,
  SUBMISSION_SIGN_IN_DESCRIPTION,
  SUBMISSION_SIGN_IN_TITLE,
} from './SubmissionDetailSection.constants';
import { TestCaseResult } from './TestCaseResult';

export function SubmissionDetailSection() {
  const { id } = useParams<{ id: string }>();
  const [submission, setSubmission] = useState<SubmissionDetail | null>(null);
  const [status, setStatus] = useState<'loading' | 'guest' | 'ready' | 'error'>('loading');

  useEffect(() => {
    let isCurrent = true;

    async function loadSubmission() {
      setStatus('loading');

      try {
        const user = await getActiveSession();
        const detail = user && (await getSubmissionDetail(id));

        if (!isCurrent) return;

        setSubmission(detail);
        setStatus(detail ? 'ready' : 'guest');
      } catch {
        if (isCurrent) setStatus('error');
      }
    }

    void loadSubmission();

    return () => {
      isCurrent = false;
    };
  }, [id]);

  if (status === 'guest') {
    return (
      <ContentColumn className="py-16">
        <SignInPrompt
          title={SUBMISSION_SIGN_IN_TITLE}
          description={SUBMISSION_SIGN_IN_DESCRIPTION}
        />
      </ContentColumn>
    );
  }

  if (status !== 'ready' || !submission) {
    return (
      <ContentColumn className="py-20 text-center">
        <p role="status" className="text-muted-foreground">
          {status === 'error' ? SUBMISSION_LOAD_ERROR : SUBMISSION_LOADING_MESSAGE}
        </p>
        {status === 'error' && (
          <Link
            href={SUBMISSION_HISTORY_HREF}
            className={buttonVariants({ variant: 'outline', className: 'mt-6' })}
          >
            {SUBMISSION_HISTORY_LINK}
          </Link>
        )}
      </ContentColumn>
    );
  }

  const isAccepted = submission.status === 'ACCEPTED';
  const metrics = [
    {
      label: 'Result',
      value: SUBMISSION_STATUS_LABELS[submission.status],
      icon: isAccepted ? CheckCircle2 : XCircle,
    },
    {
      label: 'Tests passed',
      value: `${submission.passedTestCases}/${submission.totalTestCases}`,
      icon: Code2,
    },
    { label: 'Time', value: formatExecutionTime(submission.executionTimeMs), icon: Clock3 },
    { label: 'Memory', value: formatMemory(submission.memoryUsedKB), icon: HardDrive },
  ];

  return (
    <>
      <PageHeader
        size="compact"
        eyebrow={SUBMISSION_MODE_LABELS[submission.mode]}
        title={submission.problem.title}
        description={[
          DIFFICULTY_LABELS[submission.problem.difficulty],
          formatLanguage(submission.language),
          formatSubmittedAt(submission.createdAt),
        ].join(' · ')}
      />

      <ContentColumn className="py-8 sm:py-10">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <Link
            href={SUBMISSION_HISTORY_HREF}
            className="text-muted-foreground hover:text-foreground inline-flex items-center gap-2 text-sm font-medium transition-colors"
          >
            <ArrowLeft className="size-4" />
            {SUBMISSION_HISTORY_LINK}
          </Link>
          <Link
            href={`/practice/${submission.problem.slug}`}
            className={buttonVariants({ size: 'sm' })}
          >
            {SUBMISSION_PROBLEM_LINK}
            <ArrowRight />
          </Link>
        </div>

        <dl className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {metrics.map(({ label, value, icon: Icon }) => (
            <div key={label} className="border-border bg-card rounded-xl border p-4">
              <dt className="text-muted-foreground flex items-center justify-between gap-2 text-sm">
                {label}
                <Icon aria-hidden="true" className="size-4 shrink-0" />
              </dt>
              <dd className="text-foreground mt-2 text-lg font-semibold tabular-nums">{value}</dd>
            </div>
          ))}
        </dl>

        <section
          aria-labelledby="submission-results-title"
          className="border-border bg-card rounded-card mt-8 overflow-hidden border"
        >
          <h2
            id="submission-results-title"
            className="border-border text-foreground border-b p-5 font-semibold"
          >
            {SUBMISSION_RESULTS_HEADING}
          </h2>

          {submission.status === 'INTERNAL_ERROR' && (
            <p className="border-border text-muted-foreground border-b p-5 text-sm">
              {JUDGE_OUTAGE_MESSAGE}
            </p>
          )}

          <ul className="divide-border divide-y">
            {submission.results.map((result) => (
              <TestCaseResult key={result.testCaseOrder} result={result} />
            ))}
          </ul>
        </section>

        <SubmissionCode submission={submission} />
      </ContentColumn>
    </>
  );
}
