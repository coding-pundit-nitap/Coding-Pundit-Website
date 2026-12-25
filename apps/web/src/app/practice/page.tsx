import type { Metadata } from 'next';

import { BookmarksSection } from '@/sections/practice/bookmarks';
import { ProblemListSection } from '@/sections/practice/problem-list';
import { ProgressSection } from '@/sections/practice/progress';
import { SubmissionHistorySection } from '@/sections/practice/submissions';
import { parsePracticeTab, PracticeTabsSection } from '@/sections/practice/tabs';

export const metadata: Metadata = {
  title: 'Practice',
  description: 'Solve data structures and algorithms problems with Coding Pundit.',
};

interface PracticePageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default async function PracticePage({ searchParams }: PracticePageProps) {
  const params = await searchParams;
  const activeTab = parsePracticeTab(params.tab);

  return (
    <>
      <PracticeTabsSection activeTab={activeTab} />
      {activeTab === 'problems' && <ProblemListSection searchParams={params} />}
      {activeTab === 'progress' && <ProgressSection />}
      {activeTab === 'bookmarks' && <BookmarksSection />}
      {activeTab === 'submissions' && <SubmissionHistorySection />}
    </>
  );
}
