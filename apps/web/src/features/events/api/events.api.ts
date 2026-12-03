import { DEFAULT_UPCOMING_EVENTS_LIMIT } from '../constants/event.constants';
import { placeholderEvents } from '../data/events.data';
import type { Event } from '../interfaces/event.interface';
import {
  byStartDateAscending,
  byStartDateDescending,
  isPastEvent,
  isUpcomingEvent,
} from '../lib/is-upcoming-event';

export async function getUpcomingEvents(
  limit: number = DEFAULT_UPCOMING_EVENTS_LIMIT,
): Promise<Event[]> {
  return placeholderEvents
    .filter((event) => isUpcomingEvent(event))
    .sort(byStartDateAscending)
    .slice(0, limit);
}

export async function getPastEvents(limit?: number): Promise<Event[]> {
  return placeholderEvents
    .filter((event) => isPastEvent(event))
    .sort(byStartDateDescending)
    .slice(0, limit);
}

export async function getAllEvents(): Promise<Event[]> {
  return [...placeholderEvents].sort(byStartDateDescending);
}

export async function getEventBySlug(slug: string): Promise<Event | null> {
  return placeholderEvents.find((event) => event.slug === slug) ?? null;
}
