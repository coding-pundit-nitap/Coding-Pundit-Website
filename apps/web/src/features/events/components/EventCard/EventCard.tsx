import { formatEventDate } from '../../lib/format-event-date';

import type { EventCardProps } from './EventCard.interface';

export function EventCard({ event }: EventCardProps) {
  return (
    <article className="rounded-card border-border bg-surface flex flex-col gap-2 border p-5">
      <time dateTime={event.startsAt} className="text-muted text-sm">
        {formatEventDate(event.startsAt)}
      </time>

      <h3 className="text-foreground text-lg font-semibold">{event.title}</h3>

      <p className="text-muted text-sm">{event.summary}</p>
      <p className="text-muted mt-auto pt-2 text-xs">{event.location}</p>
    </article>
  );
}
