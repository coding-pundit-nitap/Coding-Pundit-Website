import { Suspense } from 'react';

import { HeroSection } from '@/sections/home/hero';
import { LatestNewsSection, LatestNewsSkeleton } from '@/sections/home/latest-news';
import { UpcomingEventsSection } from '@/sections/home/upcoming-events';

export default function HomePage() {
  return (
    <>
      <Suspense fallback={<LatestNewsSkeleton />}>
        <LatestNewsSection />
      </Suspense>
      <HeroSection />
      <UpcomingEventsSection />
    </>
  );
}
