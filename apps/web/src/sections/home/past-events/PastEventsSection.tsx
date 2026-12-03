import Link from 'next/link';
import { ArrowRight, History } from 'lucide-react';
import { getPastEvents } from '../../../features/events/api/events.api';
import { PastEventCard } from './components/PastEventCard';

export async function PastEventsSection() {
  const events = await getPastEvents(3);

  return (
    <section className="border-border bg-muted/20 border-y px-6 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-primary text-sm font-semibold uppercase tracking-widest">
              Memories and milestones
            </p>
            <h2 className="text-foreground mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              Past Events
            </h2>
          </div>
          <Link
            href="/events"
            className="text-primary inline-flex items-center gap-2 text-sm font-semibold hover:underline"
          >
            View all <ArrowRight size={17} />
          </Link>
        </div>
        {events.length === 0 ? (
          <div className="border-border bg-card rounded-2xl border border-dashed px-6 py-12 text-center">
            <History className="text-primary mx-auto mb-4" size={30} />
            <p className="text-muted-foreground">No past events available.</p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {events.map((event) => (
              <PastEventCard key={event.id} event={event} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
