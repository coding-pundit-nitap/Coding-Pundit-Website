import { CalendarDays, MapPin, CheckCircle2, ArrowUpRight } from 'lucide-react';
import { formatEventDate } from '@/features/events';
import type { Event } from '@/features/events';

interface PastEventCardProps {
  event: Event;
}

export function PastEventCard({ event }: PastEventCardProps) {
  return (
    <article className="border-border bg-card hover:border-primary/30 group relative flex h-full flex-col overflow-hidden rounded-2xl border shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
      <div className="from-primary/50 via-primary to-primary/30 h-2 bg-gradient-to-r" />

      <div className="flex flex-1 flex-col p-6">
        <div className="mb-5 flex items-center justify-between">
          <span className="bg-primary/10 text-primary inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold">
            <CheckCircle2 size={14} />
            Completed
          </span>

          <ArrowUpRight
            size={20}
            className="text-muted-foreground group-hover:text-primary transition-colors"
          />
        </div>

        <div className="text-muted-foreground mb-4 flex items-center gap-2 text-sm">
          <CalendarDays size={16} className="text-primary" />
          <time dateTime={event.startsAt}>{formatEventDate(event.startsAt)}</time>
        </div>

        <h3 className="text-foreground group-hover:text-primary text-xl font-bold leading-snug transition-colors">
          {event.title}
        </h3>

        <p className="text-muted-foreground mt-3 flex-1 text-sm leading-7">{event.summary}</p>

        <div className="border-border text-muted-foreground mt-6 flex items-start gap-2 border-t pt-4 text-sm">
          <MapPin size={16} className="text-primary mt-0.5 shrink-0" />
          <span>{event.location}</span>
        </div>
      </div>
    </article>
  );
}
