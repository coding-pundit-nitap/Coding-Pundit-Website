import { problemResponseSchema } from '@pundit/contracts';
import { z } from 'zod';

import { apiFetch, apiFetchPaginated } from '@/lib/api/api-client';

const bookmarkSchema = z.object({
  userId: z.uuid(),
  problemId: z.uuid(),
  createdAt: z.string().datetime(),
  problem: problemResponseSchema,
});

const bookmarkMutationSchema = z.object({
  userId: z.uuid(),
  problemId: z.uuid(),
  createdAt: z.string().datetime(),
});

export type ProblemBookmark = z.infer<typeof bookmarkSchema>;

export async function getBookmarks(page = 1, limit = 10) {
  const params = new URLSearchParams({
    page: String(page),
    limit: String(limit),
  });

  return apiFetchPaginated(`/bookmarks?${params.toString()}`, bookmarkSchema);
}

export async function addBookmark(problemId: string) {
  return apiFetch(`/bookmarks/${encodeURIComponent(problemId)}`, bookmarkMutationSchema, {
    method: 'POST',
  });
}

export async function removeBookmark(problemId: string) {
  return apiFetch(
    `/bookmarks/${encodeURIComponent(problemId)}`,
    z.object({ problemId: z.uuid() }),
    { method: 'DELETE' },
  );
}
