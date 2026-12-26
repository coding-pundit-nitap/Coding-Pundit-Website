import { Activity, CheckCircle2, Code2, Percent } from 'lucide-react';

import { MISSING_METRIC_LABEL } from '@/features/problems';

import type { SubmissionStatCardsProps } from './SubmissionHistorySection.interface';

export function SubmissionStatCards({ stats }: SubmissionStatCardsProps) {
  const cards = [
    { label: 'Total submissions', value: stats?.totalSubmissions, icon: Activity },
    { label: 'Accepted', value: stats?.acceptedSubmissions, icon: CheckCircle2 },
    { label: 'Problems solved', value: stats?.solvedProblems, icon: Code2 },
    {
      label: 'Acceptance rate',
      value: stats ? `${Math.round(stats.acceptanceRate)}%` : undefined,
      icon: Percent,
    },
  ];

  return (
    <dl className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {cards.map(({ label, value, icon: Icon }) => (
        <div key={label} className="border-border bg-card rounded-xl border p-4">
          <dt className="text-muted-foreground flex items-start justify-between gap-2 text-sm">
            {label}
            <Icon aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
          </dt>
          <dd className="font-display text-foreground mt-2 text-2xl font-semibold tabular-nums">
            {value ?? MISSING_METRIC_LABEL}
          </dd>
        </div>
      ))}
    </dl>
  );
}
