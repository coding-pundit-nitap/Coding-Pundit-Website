import { MAX_PAGE_SIZE, problemResponseSchema } from '@pundit/contracts';
import { z } from 'zod';

import { apiFetch, apiFetchPaginated } from '@/lib/api/api-client';

import { BOOKMARKS_PAGE_SIZE } from '../constants/problem.constants';
import { fetchAllPages } from '../lib/fetch-all-pages';

const bookmarkSchema = z.object({
  userId: z.uuid(),
  problemId: z.uuid(),
  createdAt: z.string().datetime(),
});

const bookmarkedProblemSchema = bookmarkSchema.extend({ problem: problemResponseSchema });

export type BookmarkPage = Awaited<
  ReturnType<typeof apiFetchPaginated<z.infer<typeof bookmarkedProblemSchema>>>
>;

export async function getBookmarks(page = 1, limit = BOOKMARKS_PAGE_SIZE): Promise<BookmarkPage> {
  const params = new URLSearchParams({ page: String(page), limit: String(limit) });

  return apiFetchPaginated(`/bookmarks?${params.toString()}`, bookmarkedProblemSchema);
}

export async function getBookmarkedProblemIds(): Promise<string[]> {
  const problems = await fetchAllPages(async (page) => {
    const { data, pagination } = await getBookmarks(page, MAX_PAGE_SIZE);

    return { data: data.map(({ problem }) => problem), pagination };
  });

  return problems.map(({ id }) => id);
}

export async function addBookmark(problemId: string): Promise<void> {
  await apiFetch(`/bookmarks/${encodeURIComponent(problemId)}`, bookmarkSchema, {
    method: 'POST',
  });
}

export async function removeBookmark(problemId: string): Promise<void> {
  await apiFetch(
    `/bookmarks/${encodeURIComponent(problemId)}`,
    bookmarkSchema.pick({ problemId: true }),
    { method: 'DELETE' },
  );
}
