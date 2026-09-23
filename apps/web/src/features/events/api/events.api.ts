import { DEFAULT_UPCOMING_EVENTS_LIMIT } from '../constants/event.constants';
import { placeholderEvents } from '../data/events.data';
import type { Event } from '../interfaces/event.interface';
import { byStartDateAscending, isUpcomingEvent } from '../lib/is-upcoming-event';

export async function getUpcomingEvents(
  limit: number = DEFAULT_UPCOMING_EVENTS_LIMIT,
): Promise<Event[]> {
  return placeholderEvents
    .filter((event) => isUpcomingEvent(event))
    .sort(byStartDateAscending)
    .slice(0, limit);
}

export async function getEventBySlug(slug: string): Promise<Event | null> {
  return placeholderEvents.find((event) => event.slug === slug) ?? null;
}
