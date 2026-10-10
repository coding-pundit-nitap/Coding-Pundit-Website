import { formatEventDate } from '../../lib/format-event-date';

import type { EventCardProps } from './EventCard.interface';

export function EventCard({ event }: EventCardProps) {
  return (
    <article className="rounded-card border-border flex flex-col gap-2 border bg-slate-400 p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <time dateTime={event.startsAt} className="text-muted text-sm">
        {formatEventDate(event.startsAt)}
      </time>

      <h3 className="text-lg font-semibold text-white">{event.title}</h3>

      <p className="text-muted text-sm">{event.summary}</p>
      <p className="text-muted mt-auto pt-2 text-xs">{event.location}</p>
    </article>
  );
}
