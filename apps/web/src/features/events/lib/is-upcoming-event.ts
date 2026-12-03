import type { Event } from '../interfaces/event.interface';

export function isUpcomingEvent(event: Event, now: number = Date.now()): boolean {
  return new Date(event.startsAt).getTime() >= now;
}

export function byStartDateAscending(a: Event, b: Event): number {
  return a.startsAt.localeCompare(b.startsAt);
}

export function isPastEvent(event: Event, now: number = Date.now()): boolean {
  return new Date(event.startsAt).getTime() < now;
}
