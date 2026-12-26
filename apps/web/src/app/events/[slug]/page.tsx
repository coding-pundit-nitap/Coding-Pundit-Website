import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { getEventBySlug } from '@/features/events';
import { EventDetailSection } from '@/sections/events/detail';

export async function generateMetadata({ params }: PageProps<'/events/[slug]'>): Promise<Metadata> {
  const event = await getEventBySlug((await params).slug);

  return event ? { title: event.title, description: event.summary } : { title: 'Event not found' };
}

export default async function EventDetailPage({ params }: PageProps<'/events/[slug]'>) {
  const event = await getEventBySlug((await params).slug);

  if (!event) notFound();

  return <EventDetailSection event={event} />;
}
