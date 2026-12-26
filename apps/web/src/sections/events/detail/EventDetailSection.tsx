import { ArrowLeft, CalendarDays, Clock3, ExternalLink, MapPin } from 'lucide-react';
import Link from 'next/link';

import { Badge, buttonVariants } from '@pundit/ui';

import { ContentColumn } from '@/components';
import {
  EVENT_CATEGORIES,
  EVENT_RUNNING_LABEL,
  EventRegistration,
  EventShareActions,
  formatEventDate,
  isRunningEvent,
  isUpcomingEvent,
} from '@/features/events';

import {
  EVENT_DETAIL_ABOUT_HEADING,
  EVENT_DETAIL_BACK_LINK,
  EVENT_DETAIL_EXTERNAL_LINK,
  EVENT_DETAIL_SHARE_HEADING,
} from './EventDetailSection.constants';
import type { EventDetailSectionProps } from './EventDetailSection.interface';
import { EventFact } from './EventFact';

export function EventDetailSection({ event }: EventDetailSectionProps) {
  const isOpen = isUpcomingEvent(event);
  const category = EVENT_CATEGORIES.find((item) => item.value === event.category);

  return (
    <ContentColumn className="py-10 sm:py-14">
      <article className="mx-auto max-w-3xl">
        <Link
          href="/events"
          className="text-muted-foreground hover:text-foreground mb-6 inline-flex items-center gap-2 text-sm font-medium transition-colors"
        >
          <ArrowLeft className="size-4" />
          {EVENT_DETAIL_BACK_LINK}
        </Link>

        <div className="border-border bg-card rounded-card border p-6 sm:p-10">
          <div className="flex flex-wrap items-center gap-2">
            {isRunningEvent(event) && <Badge variant="primary">{EVENT_RUNNING_LABEL}</Badge>}
            {category && <Badge>{category.label}</Badge>}
          </div>

          <h1 className="text-foreground mt-4 text-balance break-words text-3xl font-semibold tracking-tight sm:text-4xl">
            {event.title}
          </h1>
          <p className="text-muted-foreground mt-4 leading-7">{event.summary}</p>

          <dl className="border-border text-muted-foreground mt-8 grid gap-4 border-y py-6 text-sm sm:grid-cols-2">
            <EventFact icon={CalendarDays} label="Starts">
              <time dateTime={event.startsAt}>{formatEventDate(event.startsAt)}</time>
            </EventFact>
            {event.endsAt && (
              <EventFact icon={Clock3} label="Ends">
                <time dateTime={event.endsAt}>{formatEventDate(event.endsAt)}</time>
              </EventFact>
            )}
            <EventFact icon={MapPin} label="Venue" className="sm:col-span-2">
              {event.location}
            </EventFact>
          </dl>

          <EventRegistration eventId={event.id} isOpen={isOpen} />

          {isOpen && event.registrationUrl && (
            <a
              href={event.registrationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({ variant: 'outline', className: 'mt-4' })}
            >
              {EVENT_DETAIL_EXTERNAL_LINK}
              <ExternalLink />
            </a>
          )}

          <h2 className="mt-10 text-lg font-semibold tracking-tight">
            {EVENT_DETAIL_ABOUT_HEADING}
          </h2>
          <p className="text-muted-foreground mt-3 whitespace-pre-wrap break-words leading-7">
            {event.description}
          </p>

          <div className="border-border mt-8 flex flex-wrap items-center justify-between gap-3 border-t pt-6">
            <h2 className="text-sm font-semibold">{EVENT_DETAIL_SHARE_HEADING}</h2>
            <EventShareActions title={event.title} slug={event.slug} />
          </div>
        </div>
      </article>
    </ContentColumn>
  );
}
