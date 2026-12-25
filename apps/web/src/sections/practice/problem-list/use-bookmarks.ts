'use client';

import { useEffect, useState } from 'react';

import { addBookmark, getBookmarkedProblemIds, removeBookmark } from '@/features/problems';

import { BOOKMARK_LOAD_ERROR, BOOKMARK_SAVE_ERROR } from './ProblemListSection.constants';
import type { PracticeSession } from './ProblemListSection.interface';

export function useBookmarks(session: PracticeSession) {
  const [bookmarkedIds, setBookmarkedIds] = useState<ReadonlySet<string>>(new Set());
  const [bookmarkError, setBookmarkError] = useState<string | null>(null);

  useEffect(() => {
    if (session !== 'member') return;

    let active = true;

    getBookmarkedProblemIds()
      .then((ids) => {
        if (active) setBookmarkedIds(new Set(ids));
      })
      .catch(() => {
        if (active) setBookmarkError(BOOKMARK_LOAD_ERROR);
      });

    return () => {
      active = false;
    };
  }, [session]);

  async function toggleBookmark(problemId: string) {
    const isSaved = bookmarkedIds.has(problemId);

    try {
      await (isSaved ? removeBookmark(problemId) : addBookmark(problemId));
      setBookmarkError(null);
      setBookmarkedIds((current) => {
        const next = new Set(current);

        if (isSaved) next.delete(problemId);
        else next.add(problemId);

        return next;
      });
    } catch {
      setBookmarkError(BOOKMARK_SAVE_ERROR);
    }
  }

  return { bookmarkedIds, bookmarkError, toggleBookmark };
}
