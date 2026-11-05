import { AboutHeroSection } from '@/sections/about/AboutHeroSection';
import { MissionVisionSection } from '@/sections/about/MissionVisionSection';
import { ClubStorySection } from '@/sections/about/ClubStorySection';
import { ClubJourneySection } from '@/sections/about/ClubJourneySection';
import { ClubAchievementsSection } from '@/sections/about/ClubAchievementsSection';
import { CoreTeamSection } from '@/sections/about/CoreTeamSection';
import { TestimonialsSection } from '@/sections/about/TestimonialsSection';
import { JoinJourneySection } from '@/sections/about/JoinJourneySection';

export default function AboutPage() {
  return (
    <main>
      <AboutHeroSection />
      <MissionVisionSection />
      <ClubStorySection />
      <ClubJourneySection />
      <ClubAchievementsSection />
      <CoreTeamSection />
      <TestimonialsSection />
      <JoinJourneySection />
    </main>
  );
}
