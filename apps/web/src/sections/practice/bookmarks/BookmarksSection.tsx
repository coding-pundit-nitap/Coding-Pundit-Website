'use client';

import { ArrowRight, Bookmark } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';

import { Button, buttonVariants, EmptyState } from '@pundit/ui';

import { ContentColumn } from '@/components';
import { getActiveSession, SignInPrompt } from '@/features/auth';
import { BookmarkButton, getBookmarks, ProblemRow, removeBookmark } from '@/features/problems';
import type { BookmarkPage } from '@/features/problems';

import {
  BOOKMARKS_BROWSE_LABEL,
  BOOKMARKS_DESCRIPTION,
  BOOKMARKS_EMPTY_DESCRIPTION,
  BOOKMARKS_EMPTY_TITLE,
  BOOKMARKS_GUEST_DESCRIPTION,
  BOOKMARKS_GUEST_TITLE,
  BOOKMARKS_LOAD_ERROR,
  BOOKMARKS_NEXT_LABEL,
  BOOKMARKS_PAGES_LABEL,
  BOOKMARKS_PREVIOUS_LABEL,
  BOOKMARKS_REMOVE_ERROR,
  BOOKMARKS_RETRY_LABEL,
  BOOKMARKS_TITLE,
} from './BookmarksSection.constants';

export function BookmarksSection() {
  const [bookmarks, setBookmarks] = useState<BookmarkPage | null>(null);
  const [isGuest, setIsGuest] = useState(false);
  const [page, setPage] = useState(1);
  const [refreshKey, setRefreshKey] = useState(0);
  const [hasLoadError, setHasLoadError] = useState(false);
  const [hasRemoveError, setHasRemoveError] = useState(false);

  useEffect(() => {
    let active = true;

    async function loadBookmarks() {
      try {
        const session = await getActiveSession();
        const result = session ? await getBookmarks(page) : null;

        if (!active) return;
        setIsGuest(!session);
        setBookmarks(result);
        setHasLoadError(false);
      } catch {
        if (active) setHasLoadError(true);
      }
    }

    void loadBookmarks();

    return () => {
      active = false;
    };
  }, [page, refreshKey]);

  async function handleRemove(problemId: string) {
    try {
      await removeBookmark(problemId);
      setHasRemoveError(false);

      if (bookmarks?.data.length === 1 && page > 1) setPage(page - 1);
      else setRefreshKey((key) => key + 1);
    } catch {
      setHasRemoveError(true);
    }
  }

  if (isGuest) {
    return (
      <ContentColumn className="py-10 sm:py-12">
        <SignInPrompt title={BOOKMARKS_GUEST_TITLE} description={BOOKMARKS_GUEST_DESCRIPTION} />
      </ContentColumn>
    );
  }

  return (
    <ContentColumn className="space-y-6 py-10 sm:py-12">
      <div>
        <h2 className="text-foreground text-xl font-semibold">{BOOKMARKS_TITLE}</h2>
        <p className="text-muted-foreground mt-1 text-sm">{BOOKMARKS_DESCRIPTION}</p>
      </div>

      {hasRemoveError && (
        <p role="alert" className="text-destructive text-sm">
          {BOOKMARKS_REMOVE_ERROR}
        </p>
      )}

      {hasLoadError ? (
        <div role="alert" className="space-y-4">
          <p className="text-destructive text-sm">{BOOKMARKS_LOAD_ERROR}</p>
          <Button variant="outline" size="sm" onClick={() => setRefreshKey((key) => key + 1)}>
            {BOOKMARKS_RETRY_LABEL}
          </Button>
        </div>
      ) : !bookmarks ? (
        <div aria-hidden="true" className="bg-muted rounded-card h-80 motion-safe:animate-pulse" />
      ) : bookmarks.data.length === 0 ? (
        <>
          <EmptyState
            icon={<Bookmark />}
            title={BOOKMARKS_EMPTY_TITLE}
            description={BOOKMARKS_EMPTY_DESCRIPTION}
          />
          <div className="text-center">
            <Link href="/practice" className={buttonVariants()}>
              {BOOKMARKS_BROWSE_LABEL}
              <ArrowRight />
            </Link>
          </div>
        </>
      ) : (
        <>
          <ul className="border-border bg-card divide-border rounded-card divide-y overflow-hidden border">
            {bookmarks.data.map(({ problem }) => (
              <ProblemRow
                key={problem.id}
                problem={problem}
                detail={problem.tags.map(({ tag }) => tag.name).join(' · ')}
                action={
                  <BookmarkButton
                    problemTitle={problem.title}
                    isSaved
                    onToggle={() => handleRemove(problem.id)}
                  />
                }
              />
            ))}
          </ul>

          {bookmarks.pagination.totalPages > 1 && (
            <nav
              aria-label={BOOKMARKS_PAGES_LABEL}
              className="flex flex-wrap items-center justify-between gap-3"
            >
              <p className="text-muted-foreground text-sm">
                Page {page} of {bookmarks.pagination.totalPages}
              </p>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  disabled={page <= 1}
                  onClick={() => setPage(page - 1)}
                >
                  {BOOKMARKS_PREVIOUS_LABEL}
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  disabled={page >= bookmarks.pagination.totalPages}
                  onClick={() => setPage(page + 1)}
                >
                  {BOOKMARKS_NEXT_LABEL}
                </Button>
              </div>
            </nav>
          )}
        </>
      )}
    </ContentColumn>
  );
}
