import { ArrowRight, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';

import { cn } from '@pundit/ui';

import { PendingLinkContent } from '@/components';

import { DifficultyBadge } from '../DifficultyBadge';
import type { ProblemRowProps } from './ProblemRow.interface';

export function ProblemRow({ problem, detail, status, action }: ProblemRowProps) {
  return (
    <li className="hover:bg-muted/60 has-[a:focus-visible]:bg-muted group flex items-center transition-colors">
      <Link
        href={`/practice/${problem.slug}`}
        className="min-w-0 flex-1 focus-visible:outline-none"
      >
        <PendingLinkContent
          className={cn('flex items-center gap-4 py-4 pl-5', action ? 'pr-2' : 'pr-5')}
        >
          <div className="min-w-0 flex-1">
            <p className="text-foreground flex flex-wrap items-center gap-x-2 gap-y-1 font-medium">
              {problem.title}
              {status === 'SOLVED' && (
                <CheckCircle2 aria-label="Solved" className="text-primary size-4 shrink-0" />
              )}
              {status === 'ATTEMPTED' && (
                <span className="bg-primary/10 text-primary rounded-full px-2 py-0.5 text-xs">
                  Attempted
                </span>
              )}
            </p>
            <p className="text-muted-foreground mt-1 truncate text-sm">{detail}</p>
          </div>
          <DifficultyBadge difficulty={problem.difficulty} />
          <ArrowRight className="text-muted-foreground group-hover:text-primary hidden size-4 shrink-0 transition-transform group-hover:translate-x-1 sm:block" />
        </PendingLinkContent>
      </Link>
      {action}
    </li>
  );
}
