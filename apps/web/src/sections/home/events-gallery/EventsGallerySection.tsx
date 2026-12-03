import Image from 'next/image';

import { cn } from '@pundit/ui';

import { ContentColumn, SectionHeader } from '@/components';
import { getGalleryPhotos } from '@/features/gallery';

import {
  EVENTS_GALLERY_DATE_FORMAT,
  EVENTS_GALLERY_DESCRIPTION,
  EVENTS_GALLERY_EYEBROW,
  EVENTS_GALLERY_TITLE,
} from './EventsGallerySection.constants';

export async function EventsGallerySection() {
  const photos = await getGalleryPhotos();

  if (photos.length === 0) return null;

  return (
    <section className="py-24 sm:py-28">
      <ContentColumn>
        <SectionHeader
          eyebrow={EVENTS_GALLERY_EYEBROW}
          title={EVENTS_GALLERY_TITLE}
          description={EVENTS_GALLERY_DESCRIPTION}
        />
        <div className="grid gap-5 sm:grid-cols-2">
          {photos.map((photo, index) => (
            <figure
              key={photo.id}
              className={cn(
                'reveal rounded-card group relative overflow-hidden shadow-xl',
                index === 0 && 'sm:col-span-2',
              )}
            >
              <div className={cn('relative', index === 0 ? 'aspect-[21/9]' : 'aspect-[4/3]')}>
                <Image
                  src={photo.imageUrl}
                  alt={photo.title}
                  fill
                  sizes="(min-width: 1152px) 1152px, 100vw"
                  className="object-cover object-[center_75%] transition-transform duration-[1.5s] ease-out group-hover:scale-105"
                />
              </div>
              <figcaption className="from-ink/85 text-ink-foreground absolute inset-x-0 bottom-0 bg-gradient-to-t to-transparent p-6 pt-20 sm:p-8 sm:pt-24">
                <p className="text-lg font-semibold tracking-tight">{photo.title}</p>
                <p className="text-ink-foreground/70 mt-1 text-sm">
                  {new Date(photo.takenOn).toLocaleDateString('en-IN', EVENTS_GALLERY_DATE_FORMAT)}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </ContentColumn>
    </section>
  );
}
