'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

import { getActiveSession } from '@/features/auth';
import { getBookmarks, removeBookmark } from '@/features/problems';
import type { ProblemBookmark } from '@/features/problems';

export function BookmarksTab() {
  const [items, setItems] = useState<ProblemBookmark[]>([]);
  const [authenticated, setAuthenticated] = useState<boolean | null>(null);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [removeError, setRemoveError] = useState('');
  const [removing, setRemoving] = useState<string | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    let active = true;

    async function load() {
      setLoading(true);
      setError('');

      try {
        const session = await getActiveSession();
        if (!active) return;

        setAuthenticated(Boolean(session));

        if (!session) {
          setItems([]);
          return;
        }

        const result = await getBookmarks(page, 10);
        if (!active) return;

        setItems(result.data);
        setTotalPages(result.pagination.totalPages);
      } catch {
        if (active) setError('Unable to load bookmarks. Try again.');
      } finally {
        if (active) setLoading(false);
      }
    }

    void load();

    return () => {
      active = false;
    };
  }, [page, refreshKey]);

  async function handleRemove(problemId: string) {
    setRemoving(problemId);
    setError('');

    try {
      await removeBookmark(problemId);
      setRemoveError('');

      if (items.length === 1 && page > 1) {
        setPage((current) => current - 1);
      } else {
        setRefreshKey((current) => current + 1);
      }
    } catch {
      setRemoveError('Unable to remove this bookmark. Try again.');
    } finally {
      setRemoving(null);
    }
  }

  return (
    <section className="space-y-6 py-8">
      <div>
        <h2 className="text-xl font-semibold">Bookmarked Problems</h2>
        <p className="text-muted-foreground mt-1 text-sm">
          Your saved problems, ready to solve later.
        </p>
      </div>

      {loading ? (
        <p className="text-muted-foreground text-sm">Loading bookmarks...</p>
      ) : error ? (
        <div className="space-y-2">
          <p role="alert" className="text-destructive text-sm">
            {error}
          </p>
          <button
            type="button"
            onClick={() => setRefreshKey((current) => current + 1)}
            className="text-primary text-sm font-medium hover:underline"
          >
            Retry
          </button>
        </div>
      ) : authenticated === false ? (
        <p className="text-muted-foreground text-sm">Sign in to view your bookmarked problems.</p>
      ) : items.length === 0 ? (
        <p className="text-muted-foreground text-sm">
          No bookmarks yet. Save problems to find them here.
        </p>
      ) : (
        <>
          {removeError && (
            <p role="alert" className="text-destructive text-sm">
              {removeError}
            </p>
          )}
          <div className="border-border divide-border divide-y rounded-xl border">
            {items.map((bookmark) => (
              <div
                key={bookmark.problemId}
                className="flex flex-wrap items-center justify-between gap-3 p-4"
              >
                <div>
                  <Link
                    href={`/practice/${bookmark.problem.slug}`}
                    className="hover:text-primary font-medium"
                  >
                    {bookmark.problem.title}
                  </Link>
                  <p className="text-muted-foreground mt-1 text-xs">
                    {bookmark.problem.difficulty}
                  </p>
                </div>
                <button
                  type="button"
                  disabled={removing === bookmark.problemId}
                  onClick={() => void handleRemove(bookmark.problemId)}
                  className="text-destructive text-sm hover:underline disabled:opacity-50"
                >
                  {removing === bookmark.problemId ? 'Removing...' : 'Remove'}
                </button>
              </div>
            ))}
          </div>

          {totalPages > 1 && (
            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                disabled={page <= 1}
                onClick={() => setPage((current) => current - 1)}
                className="border-border rounded-lg border px-3 py-2 text-sm disabled:opacity-40"
              >
                Previous
              </button>
              <span className="text-muted-foreground text-sm">
                Page {page} of {totalPages}
              </span>
              <button
                type="button"
                disabled={page >= totalPages}
                onClick={() => setPage((current) => current + 1)}
                className="border-border rounded-lg border px-3 py-2 text-sm disabled:opacity-40"
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
}
