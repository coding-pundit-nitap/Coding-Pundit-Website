import { ArrowRight, CalendarDays } from 'lucide-react';
import Link from 'next/link';

import { buttonVariants, cn } from '@pundit/ui';

import { ContentColumn, Reveal, SectionHeader, Tilt } from '@/components';
import {
  EventCard,
  EventRow,
  getPastEvents,
  getUpcomingEvents,
  isRunningEvent,
} from '@/features/events';

import {
  UPCOMING_EVENTS_SECTION_EMPTY_CTA,
  UPCOMING_EVENTS_SECTION_EMPTY_MESSAGE,
  UPCOMING_EVENTS_SECTION_EMPTY_TITLE,
  UPCOMING_EVENTS_SECTION_EYEBROW,
  UPCOMING_EVENTS_SECTION_HEADING,
  UPCOMING_EVENTS_SECTION_LIMIT,
  UPCOMING_EVENTS_SECTION_LINK_TEXT,
  UPCOMING_EVENTS_SECTION_PAST_HEADING,
  UPCOMING_EVENTS_SECTION_PAST_LIMIT,
  UPCOMING_EVENTS_SECTION_PAST_LINK_TEXT,
} from './UpcomingEventsSection.constants';

export async function UpcomingEventsSection() {
  const [events, pastEvents] = await Promise.all([
    getUpcomingEvents(UPCOMING_EVENTS_SECTION_LIMIT).catch(() => []),
    getPastEvents(UPCOMING_EVENTS_SECTION_PAST_LIMIT).catch(() => []),
  ]);

  return (
    <section className="relative py-16 sm:py-24">
      <div className="bg-grid pointer-events-none absolute inset-0 -z-10 opacity-50 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,black,transparent)]" />

      <ContentColumn>
        <SectionHeader
          eyebrow={UPCOMING_EVENTS_SECTION_EYEBROW}
          title={UPCOMING_EVENTS_SECTION_HEADING}
          action={
            <Link
              href="/events"
              className={cn(
                buttonVariants({ variant: 'outline', size: 'sm' }),
                'group rounded-full',
              )}
            >
              {UPCOMING_EVENTS_SECTION_LINK_TEXT}
              <ArrowRight className="transition-transform group-hover:translate-x-0.5" />
            </Link>
          }
        />

        {events.length === 0 ? (
          <div className="reveal rounded-card border-border bg-card/80 flex flex-col gap-6 border p-6 backdrop-blur sm:flex-row sm:items-center sm:p-8">
            <span className="bg-primary text-primary-foreground shadow-primary/30 flex size-14 shrink-0 items-center justify-center rounded-2xl shadow-xl">
              <CalendarDays className="size-6" />
            </span>

            <div className="flex-1">
              <p className="font-display text-foreground text-xl font-semibold tracking-tight">
                {UPCOMING_EVENTS_SECTION_EMPTY_TITLE}
              </p>
              <p className="text-muted-foreground mt-1 text-pretty">
                {UPCOMING_EVENTS_SECTION_EMPTY_MESSAGE}
              </p>
            </div>

            <Link href="/signup" className={cn(buttonVariants(), 'signed-in:hidden group w-fit')}>
              {UPCOMING_EVENTS_SECTION_EMPTY_CTA}
              <ArrowRight className="transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        ) : (
          <Reveal className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {events.map((event) => (
              <Tilt key={event.id} className="h-full">
                <EventCard
                  event={event}
                  isUpcoming
                  isRunning={isRunningEvent(event)}
                  showRegistration
                />
              </Tilt>
            ))}
          </Reveal>
        )}

        {pastEvents.length > 0 && (
          <div className="reveal border-border mt-12 border-t pt-8">
            <div className="flex items-center justify-between gap-4">
              <h3 className="text-foreground text-lg font-semibold tracking-tight">
                {UPCOMING_EVENTS_SECTION_PAST_HEADING}
              </h3>
              <Link
                href="/events#past-events"
                className="text-primary group inline-flex items-center gap-1 text-sm font-medium"
              >
                {UPCOMING_EVENTS_SECTION_PAST_LINK_TEXT}
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
            <ul className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
              {pastEvents.map((event) => (
                <li key={event.id}>
                  <EventRow event={event} />
                </li>
              ))}
            </ul>
          </div>
        )}
      </ContentColumn>
    </section>
  );
}
