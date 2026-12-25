'use client';

import { Bookmark } from 'lucide-react';
import { useTransition } from 'react';

import { cn } from '@pundit/ui';

import type { BookmarkButtonProps } from './BookmarkButton.interface';

export function BookmarkButton({ problemTitle, isSaved, onToggle }: BookmarkButtonProps) {
  const [isPending, startTransition] = useTransition();

  function handleClick() {
    if (!isPending) startTransition(onToggle);
  }

  return (
    <button
      type="button"
      aria-label={`Bookmark ${problemTitle}`}
      aria-pressed={isSaved}
      aria-busy={isPending}
      title={isSaved ? 'Remove bookmark' : 'Save for later'}
      onClick={handleClick}
      className="text-muted-foreground hover:text-primary focus-visible:ring-ring mr-3 flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2"
    >
      <Bookmark
        aria-hidden="true"
        className={cn(
          'size-5 transition-opacity',
          isSaved && 'text-primary fill-current',
          isPending && 'opacity-50',
        )}
      />
    </button>
  );
}
