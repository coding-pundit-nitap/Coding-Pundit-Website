import type { Metadata } from 'next';
import { Suspense } from 'react';

import { BookmarksSection } from '@/sections/practice/bookmarks';
import { ProblemListSection, ProblemListSkeleton } from '@/sections/practice/problem-list';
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
      {activeTab === 'problems' && (
        <Suspense fallback={<ProblemListSkeleton />}>
          <ProblemListSection searchParams={params} />
        </Suspense>
      )}
      {activeTab === 'progress' && <ProgressSection />}
      {activeTab === 'bookmarks' && <BookmarksSection />}
      {activeTab === 'submissions' && <SubmissionHistorySection />}
    </>
  );
}
