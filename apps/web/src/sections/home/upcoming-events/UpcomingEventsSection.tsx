import { EventCard, getUpcomingEvents } from '@/features/events';
import Link from 'next/link';
import { ArrowRight, CalendarDays } from 'lucide-react';
import {
  UPCOMING_EVENTS_SECTION_EMPTY_MESSAGE,
  UPCOMING_EVENTS_SECTION_HEADING,
  UPCOMING_EVENTS_SECTION_LIMIT,
} from './UpcomingEventsSection.constants';

export async function UpcomingEventsSection() {
  const events = await getUpcomingEvents(UPCOMING_EVENTS_SECTION_LIMIT);

  return (
    <section className="px-6 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-primary text-sm font-semibold uppercase tracking-widest">
              Mark your calendar
            </p>
            <h2 className="text-foreground mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              {UPCOMING_EVENTS_SECTION_HEADING}
            </h2>
          </div>
          <Link
            href="/events"
            className="text-primary inline-flex items-center gap-2 text-sm font-semibold hover:underline"
          >
            All events <ArrowRight size={17} />
          </Link>
        </div>
        {events.length === 0 ? (
          <div className="border-border bg-card rounded-2xl border border-dashed px-6 py-12 text-center">
            <CalendarDays className="text-primary mx-auto mb-4" size={30} />
            <p className="text-muted-foreground">{UPCOMING_EVENTS_SECTION_EMPTY_MESSAGE}</p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {events.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
