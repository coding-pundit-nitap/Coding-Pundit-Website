import { EventCard, getUpcomingEvents } from '@/features/events';

import {
  UPCOMING_EVENTS_SECTION_EMPTY_MESSAGE,
  UPCOMING_EVENTS_SECTION_HEADING,
  UPCOMING_EVENTS_SECTION_LIMIT,
} from './UpcomingEventsSection.constants';

export async function UpcomingEventsSection() {
  const events = await getUpcomingEvents(UPCOMING_EVENTS_SECTION_LIMIT);

  return (
    <section className="px-6 py-16">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-foreground mb-8 text-2xl font-semibold">
          {UPCOMING_EVENTS_SECTION_HEADING}
        </h2>

        {events.length === 0 ? (
          <p className="text-muted">{UPCOMING_EVENTS_SECTION_EMPTY_MESSAGE}</p>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {events.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
