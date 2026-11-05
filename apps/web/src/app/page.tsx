import { PastEventsSection } from '../sections/home/past-events/PastEventsSection';
import { UpcomingEventsSection } from '../sections/home/upcoming-events/UpcomingEventsSection';
import { EventsGallerySection } from '../sections/home/events-gallery/EventsGallerySection';
import { HeroSection } from '../sections/home/hero/HeroSection';
import { ExploreClubSection } from '@/sections/home/explore-club';
import { ClubHighlightsSection } from '../sections/home/ClubHighlightsSection';

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <ExploreClubSection />
      <ClubHighlightsSection />
      {/*  <FilterBarSection />*/}

      <UpcomingEventsSection />
      <PastEventsSection />
      <EventsGallerySection />
    </main>
  );
}
