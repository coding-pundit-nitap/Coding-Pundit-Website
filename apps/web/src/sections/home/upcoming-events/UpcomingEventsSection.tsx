import { ArrowRight, CalendarDays } from 'lucide-react';
import Link from 'next/link';

import { buttonVariants, EmptyState } from '@pundit/ui';

import { ContentColumn, SectionHeader } from '@/components';
import { EventCard, getUpcomingEvents } from '@/features/events';

import {
  UPCOMING_EVENTS_SECTION_EMPTY_MESSAGE,
  UPCOMING_EVENTS_SECTION_EMPTY_TITLE,
  UPCOMING_EVENTS_SECTION_EYEBROW,
  UPCOMING_EVENTS_SECTION_HEADING,
  UPCOMING_EVENTS_SECTION_LIMIT,
  UPCOMING_EVENTS_SECTION_LINK_TEXT,
} from './UpcomingEventsSection.constants';

export async function UpcomingEventsSection() {
  const events = await getUpcomingEvents(UPCOMING_EVENTS_SECTION_LIMIT);

  return (
    <section className="py-24 sm:py-28">
      <ContentColumn>
        <SectionHeader
          eyebrow={UPCOMING_EVENTS_SECTION_EYEBROW}
          title={UPCOMING_EVENTS_SECTION_HEADING}
          action={
            <Link href="/events" className={buttonVariants({ variant: 'outline', size: 'sm' })}>
              {UPCOMING_EVENTS_SECTION_LINK_TEXT}
              <ArrowRight />
            </Link>
          }
        />
        {events.length === 0 ? (
          <EmptyState
            icon={<CalendarDays />}
            title={UPCOMING_EVENTS_SECTION_EMPTY_TITLE}
            description={UPCOMING_EVENTS_SECTION_EMPTY_MESSAGE}
            className="reveal"
          />
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {events.map((event) => (
              <div key={event.id} className="reveal">
                <EventCard event={event} isUpcoming />
              </div>
            ))}
          </div>
        )}
      </ContentColumn>
    </section>
  );
}
