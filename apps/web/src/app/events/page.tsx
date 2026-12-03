import { EventCard, getPastEvents, getUpcomingEvents } from '@/features/events';

export default async function EventsPage() {
  const [upcomingEvents, pastEvents] = await Promise.all([getUpcomingEvents(), getPastEvents()]);

  return (
    <main className="min-h-screen bg-[#F7FAF7] px-5 py-16 text-[#123524]">
      <div className="mx-auto max-w-7xl">
        <header className="mb-12 text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-[#16804A]">
            NIT AP Coding Club
          </p>
          <h1 className="mt-3 text-4xl font-bold">Club Events</h1>
          <p className="mt-4 text-gray-600">
            Explore our upcoming activities and past event highlights.
          </p>
        </header>

        <section className="mb-14">
          <h2 className="mb-6 text-2xl font-bold">Upcoming Events</h2>
          {upcomingEvents.length ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {upcomingEvents.map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          ) : (
            <p className="rounded-xl border border-dashed border-gray-300 bg-white p-8 text-center text-gray-600">
              No upcoming events are scheduled right now.
            </p>
          )}
        </section>

        <section>
          <h2 className="mb-6 text-2xl font-bold">Past Events</h2>
          {pastEvents.length ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {pastEvents.map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          ) : (
            <p className="rounded-xl border border-dashed border-gray-300 bg-white p-8 text-center text-gray-600">
              No past events are available yet.
            </p>
          )}
        </section>
      </div>
    </main>
  );
}
