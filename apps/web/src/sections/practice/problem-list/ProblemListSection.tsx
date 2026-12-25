import { ContentColumn, PageHeader } from '@/components';
import { getLearnTracks, getLessonSummaries } from '@/features/learn';
import { getProblemDifficultyCounts, getProblems } from '@/features/problems';

import { BookmarksTab } from '../bookmarks/BookmarksTab';
import { ProgressTab } from '../progress/ProgressTab';
import { SubmissionHistorySection } from '../submissions';
import { PracticeTabs } from '../tabs/PracticeTabs';
import type { PracticeTab } from '../tabs/PracticeTabs';

import { EMPTY_PROBLEM_PAGE, PROBLEM_LIST_PAGE_SIZE } from './ProblemListSection.constants';
import type { ProblemListSectionProps } from './ProblemListSection.interface';
import { ProblemListView } from './ProblemListSection.view';
import { parseProblemFilters } from './parse-problem-filters';

export async function ProblemListSection({ searchParams }: ProblemListSectionProps) {
  const filters = parseProblemFilters(searchParams);
  const rawTab = [searchParams.tab].flat()[0];

  const activeTab: PracticeTab =
    rawTab === 'progress' || rawTab === 'bookmarks' || rawTab === 'submissions'
      ? rawTab
      : 'problems';

  let problemPage = EMPTY_PROBLEM_PAGE;
  let difficultyCounts = { ALL: 0, EASY: 0, MEDIUM: 0, HARD: 0 };
  let hasError = false;

  const [tracks, lessons] = await Promise.all([getLearnTracks(), getLessonSummaries()]);

  if (activeTab === 'problems') {
    try {
      [problemPage, difficultyCounts] = await Promise.all([
        getProblems({
          ...filters,
          progress: undefined,
          limit: PROBLEM_LIST_PAGE_SIZE,
        }),
        getProblemDifficultyCounts(),
      ]);
    } catch {
      hasError = true;
    }
  }

  return (
    <>
      <PageHeader
        size="compact"
        eyebrow="DSA practice"
        title="Sharpen your problem-solving skills."
        description="Practice problems, track progress and revisit your saved work."
      />

      <ContentColumn>
        <PracticeTabs activeTab={activeTab} />
      </ContentColumn>

      {activeTab === 'problems' && (
        <ProblemListView
          problemPage={problemPage}
          difficultyCounts={difficultyCounts}
          filters={filters}
          hasError={hasError}
          tracks={tracks}
          lessons={lessons}
        />
      )}

      {activeTab === 'progress' && (
        <ContentColumn>
          <ProgressTab />
        </ContentColumn>
      )}

      {activeTab === 'bookmarks' && (
        <ContentColumn>
          <BookmarksTab />
        </ContentColumn>
      )}

      {activeTab === 'submissions' && <SubmissionHistorySection showPageHeader={false} />}
    </>
  );
}
