import Link from 'next/link';

import { PendingLinkContent } from '@/components';

import { EVENT_CATEGORIES } from '../../constants/event.constants';
import { getEventDateParts } from '../../lib/get-event-date-parts';

import type { EventRowProps } from './EventRow.interface';

export function EventRow({ event }: EventRowProps) {
  const { day, month } = getEventDateParts(event.startsAt);
  const category = EVENT_CATEGORIES.find((item) => item.value === event.category);

  return (
    <Link
      href={`/events/${event.slug}`}
      className="focus-visible:outline-primary group block rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4"
    >
      <PendingLinkContent className="flex items-center gap-4">
        <time
          dateTime={event.startsAt}
          className="bg-muted text-foreground group-hover:bg-secondary flex w-14 shrink-0 flex-col items-center rounded-2xl py-2 transition-colors duration-300"
        >
          <span className="text-muted-foreground font-mono text-[0.6rem] uppercase tracking-[0.18em]">
            {month}
          </span>
          <span className="font-display text-xl font-semibold tabular-nums leading-tight">
            {day}
          </span>
        </time>
        <span className="min-w-0">
          <span className="text-foreground group-hover:text-primary block truncate font-medium transition-colors duration-300">
            {event.title}
          </span>
          <span className="text-muted-foreground mt-0.5 block truncate text-sm">
            {category ? `${category.label} · ${event.location}` : event.location}
          </span>
        </span>
      </PendingLinkContent>
    </Link>
  );
}
