import { ArrowUpRight, CalendarDays, MapPin } from 'lucide-react';

import { Badge, Card } from '@pundit/ui';

import { formatEventDate } from '../../lib/format-event-date';

import type { EventCardProps } from './EventCard.interface';

export function EventCard({ event, isUpcoming }: EventCardProps) {
  return (
    <Card className="hover:border-primary/30 hover:shadow-primary/10 group relative h-full overflow-hidden p-6 transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl">
      <div className="from-primary/0 via-primary/60 to-primary/0 absolute inset-x-0 top-0 h-px bg-gradient-to-r opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      <div className="flex items-center justify-between">
        <Badge variant={isUpcoming ? 'primary' : 'outline'}>
          {isUpcoming ? 'Upcoming' : 'Completed'}
        </Badge>
        <ArrowUpRight className="text-muted-foreground group-hover:text-primary size-5 transition-all duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </div>

      <h3 className="text-foreground mt-6 text-xl font-semibold tracking-tight">{event.title}</h3>
      <p className="text-muted-foreground mt-3 flex-1 text-sm leading-6">{event.summary}</p>

      <div className="border-border text-muted-foreground mt-6 flex flex-col gap-2 border-t pt-5 text-sm">
        <span className="flex items-center gap-2">
          <CalendarDays className="text-primary size-4" />
          <time dateTime={event.startsAt}>{formatEventDate(event.startsAt)}</time>
        </span>
        <span className="flex items-center gap-2">
          <MapPin className="text-primary size-4" />
          {event.location}
        </span>
      </div>
    </Card>
  );
}
