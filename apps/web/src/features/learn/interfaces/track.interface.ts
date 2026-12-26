import type { Route } from 'next';

export type LearnTrackId = 'dsa' | 'web-development' | 'ai-ml';

export interface CurriculumModule {
  title: string;
  topics: string[];
  lessonSlug?: string;
}

export interface LearnTrack {
  id: LearnTrackId;
  title: string;
  tagline: string;
  description: string;
  href: Route;
  resourcesHref: Route;
  modules: CurriculumModule[];
}
