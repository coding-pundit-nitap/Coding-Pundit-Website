import { Suspense } from 'react';

import { Preloader } from '@/components';
import { ClubIntroSection } from '@/sections/home/club-intro';
import { DailyChallengeSection } from '@/sections/home/daily-challenge';
import { ExploreClubSection } from '@/sections/home/explore-club';
import { HeroSection } from '@/sections/home/hero';
import { JoinSection } from '@/sections/home/join';
import { LatestNewsSection, LatestNewsSkeleton } from '@/sections/home/latest-news';
import { LeadershipSection } from '@/sections/home/leadership';
import { StreakSection } from '@/sections/home/streak';
import { HomeStatsSection } from '@/sections/home/stats';
import { UpcomingEventsSection } from '@/sections/home/upcoming-events';

export const revalidate = 3600;

export default function HomePage() {
  return (
    <>
      <Preloader />
      <HeroSection />
      <HomeStatsSection />
      <ClubIntroSection />
      <LeadershipSection />
      <DailyChallengeSection />
      <StreakSection />
      <ExploreClubSection />
      <Suspense fallback={<LatestNewsSkeleton />}>
        <LatestNewsSection />
      </Suspense>
      <UpcomingEventsSection />
      <JoinSection />
    </>
  );
}
