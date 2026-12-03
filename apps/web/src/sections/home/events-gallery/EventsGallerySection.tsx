import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Images } from 'lucide-react';
import { galleryEvents } from './EventsGallerySection.constants';

export function EventsGallerySection() {
  return (
    <section className="px-6 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-primary text-sm font-semibold uppercase tracking-widest">
              Through the lens
            </p>
            <h2 className="text-foreground mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              Events Gallery
            </h2>
            <p className="text-muted-foreground mt-4 max-w-xl leading-7">
              A glimpse of the people, sessions and experiences that make our community.
            </p>
          </div>
          <div className="bg-primary/10 text-primary flex size-12 items-center justify-center rounded-2xl">
            <Images size={25} />
          </div>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {galleryEvents.map((event) => (
            <article
              key={event.id}
              className="border-border bg-card hover:border-primary/30 group overflow-hidden rounded-2xl border shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              <div className="bg-muted relative aspect-[4/3] overflow-hidden">
                {event.imageUrl && (
                  <Image
                    src={event.imageUrl}
                    alt={event.title}
                    fill
                    unoptimized
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition duration-500 group-hover:scale-110"
                  />
                )}
              </div>
              <div className="flex items-start justify-between gap-3 p-5">
                <div>
                  <h3 className="text-foreground font-bold">{event.title}</h3>
                  <p className="text-muted-foreground mt-2 text-sm">{event.date}</p>
                </div>
                <ArrowUpRight
                  size={18}
                  className="text-muted-foreground group-hover:text-primary shrink-0 transition-colors"
                />
              </div>
            </article>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link
            href="/events"
            className="text-primary inline-flex items-center gap-2 text-sm font-semibold hover:underline"
          >
            Explore events <ArrowUpRight size={17} />
          </Link>
        </div>
      </div>
    </section>
  );
}
