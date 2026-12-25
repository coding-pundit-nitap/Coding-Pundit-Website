import { ArrowUpRight, UserRound } from 'lucide-react';
import Image from 'next/image';

import { Card, cn } from '@pundit/ui';

import type { LeaderCardProps } from './LeaderCard.interface';

export function LeaderCard({ leader, roleLabel, duty, tone = 'default' }: LeaderCardProps) {
  const isInverted = tone === 'inverted';

  return (
    <Card
      className={cn(
        'group h-full flex-row items-center gap-5 p-4 transition-[border-color,box-shadow] duration-500 hover:shadow-2xl lg:flex-col lg:items-stretch',
        isInverted
          ? 'border-ink bg-ink text-ink-foreground hover:shadow-ink/25'
          : 'hover:border-primary/30 hover:shadow-primary/10',
      )}
    >
      <div className="bg-muted text-muted-foreground relative flex aspect-square w-28 shrink-0 items-center justify-center overflow-hidden rounded-xl lg:w-full">
        {leader.photoUrl ? (
          <Image
            src={leader.photoUrl}
            alt={leader.name}
            fill
            sizes="(min-width: 1024px) 15rem, 7rem"
            className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          />
        ) : (
          <UserRound className="size-1/3" aria-hidden="true" />
        )}
      </div>

      <div className="min-w-0 flex-1 lg:px-1 lg:pb-1">
        <p
          className={cn(
            'font-mono text-xs font-medium uppercase tracking-[0.12em]',
            isInverted ? 'text-gold' : 'text-primary',
          )}
        >
          {roleLabel}
        </p>
        <h3 className="font-display mt-1.5 text-xl font-semibold leading-snug tracking-tight">
          {leader.name}
        </h3>
        {leader.department && <p className="mt-1 text-sm font-medium">{leader.department}</p>}
        <p
          className={cn(
            'mt-2 text-sm leading-6',
            isInverted ? 'text-ink-foreground/65' : 'text-muted-foreground',
          )}
        >
          {duty}
        </p>
        {leader.links && (
          <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
            {leader.links.map(({ label, url }) => (
              <li key={url}>
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${leader.name} on ${label}`}
                  className={cn(
                    'inline-flex items-center gap-1 rounded-sm text-sm font-medium underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2',
                    isInverted ? 'text-gold' : 'text-primary',
                  )}
                >
                  {label}
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </Card>
  );
}
