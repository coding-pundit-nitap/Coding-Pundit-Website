import { ContentColumn, PageHeader } from '@/components';
import { SubmissionHistorySection } from '../submissions';

import { BookmarksTab } from '../bookmarks/BookmarksTab';
import { ProgressTab } from '../progress/ProgressTab';
import { PracticeTabs } from '../tabs/PracticeTabs';
import type { PracticeTab } from '../tabs/PracticeTabs';

import { getProblemDifficultyCounts, getProblems } from '@/features/problems';
import type { Problem, ProblemListFilters } from '@/features/problems';

import { ProblemListView } from './ProblemListSection.view';

interface ProblemListSectionProps {
  searchParams: Record<string, string | string[] | undefined>;
}

export async function ProblemListSection({ searchParams }: ProblemListSectionProps) {
  const readParam = (key: string) => {
    const value = searchParams[key];
    return Array.isArray(value) ? value[0] : value;
  };

  const rawTab = readParam('tab');
  const activeTab: PracticeTab =
    rawTab === 'progress' || rawTab === 'bookmarks' || rawTab === 'submissions'
      ? rawTab
      : 'problems';

  const rawPage = Number(readParam('page') ?? 1);
  const page = Number.isInteger(rawPage) && rawPage > 0 ? rawPage : 1;
  const rawDifficulty = readParam('difficulty');
  const difficulty =
    rawDifficulty === 'EASY' || rawDifficulty === 'MEDIUM' || rawDifficulty === 'HARD'
      ? rawDifficulty
      : undefined;

  const rawProgress = readParam('progress');
  const progress = rawProgress === 'SOLVED' || rawProgress === 'UNSOLVED' ? rawProgress : undefined;

  const initialFilters: ProblemListFilters = {
    page,
    search: readParam('search')?.trim() || undefined,
    difficulty,
    tag: readParam('tag')?.trim() || undefined,
    progress,
  };

  let problems: Problem[] = [];
  let pagination = { page: 1, limit: 20, total: 0, totalPages: 0 };
  let difficultyCounts = { ALL: 0, EASY: 0, MEDIUM: 0, HARD: 0 };
  let hasError = false;

  if (activeTab === 'problems') {
    try {
      const [result, counts] = await Promise.all([
        getProblems({ ...initialFilters, page, limit: 20 }),
        getProblemDifficultyCounts(),
      ]);
      problems = result.data;
      pagination = result.pagination;
      difficultyCounts = counts;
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
          key={JSON.stringify(initialFilters)}
          problems={problems}
          pagination={pagination}
          difficultyCounts={difficultyCounts}
          initialFilters={initialFilters}
          hasError={hasError}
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
