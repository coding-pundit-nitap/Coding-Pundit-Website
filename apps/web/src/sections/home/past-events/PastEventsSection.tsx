import { ArrowRight, History } from 'lucide-react';
import Link from 'next/link';

import { buttonVariants, EmptyState } from '@pundit/ui';

import { ContentColumn, SectionHeader } from '@/components';
import { EventCard, getPastEvents } from '@/features/events';

import {
  PAST_EVENTS_SECTION_EMPTY_TITLE,
  PAST_EVENTS_SECTION_EYEBROW,
  PAST_EVENTS_SECTION_HEADING,
  PAST_EVENTS_SECTION_LIMIT,
  PAST_EVENTS_SECTION_LINK_TEXT,
} from './PastEventsSection.constants';

export async function PastEventsSection() {
  const events = await getPastEvents(PAST_EVENTS_SECTION_LIMIT);

  return (
    <section className="border-border bg-muted/60 border-y py-24 sm:py-28">
      <ContentColumn>
        <SectionHeader
          eyebrow={PAST_EVENTS_SECTION_EYEBROW}
          title={PAST_EVENTS_SECTION_HEADING}
          action={
            <Link href="/events" className={buttonVariants({ variant: 'outline', size: 'sm' })}>
              {PAST_EVENTS_SECTION_LINK_TEXT}
              <ArrowRight />
            </Link>
          }
        />
        {events.length === 0 ? (
          <EmptyState icon={<History />} title={PAST_EVENTS_SECTION_EMPTY_TITLE} />
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {events.map((event) => (
              <div key={event.id} className="reveal">
                <EventCard event={event} isUpcoming={false} />
              </div>
            ))}
          </div>
        )}
      </ContentColumn>
    </section>
  );
}
