'use client';

import Link from 'next/link';
import { useState } from 'react';

import {
  LATEST_NEWS_SECTION_LABEL,
  LATEST_NEWS_SECTION_LINK_TEXT,
} from './LatestNewsSection.constants';
import type { LatestNewsViewProps } from './LatestNewsSection.interface';

export function LatestNewsView({ items }: LatestNewsViewProps) {
  const [isPaused, setIsPaused] = useState(false);

  return (
    <section
      aria-label={LATEST_NEWS_SECTION_LABEL}
      className="border-border bg-surface-muted border-b"
    >
      <div className="mx-auto flex max-w-5xl flex-col gap-3 px-6 py-4 sm:flex-row sm:items-center sm:gap-6">
        <p className="text-brand-600 shrink-0 text-xs font-semibold uppercase tracking-wide">
          {LATEST_NEWS_SECTION_LABEL}
        </p>

        <ul
          className="flex flex-col gap-2 sm:flex-1"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {items.map((item) => (
            <li key={item.id} className="flex items-baseline gap-3 text-sm">
              <span className="text-muted shrink-0 text-xs tabular-nums">
                {item.publishedLabel}
              </span>
              <span className={isPaused ? 'text-foreground' : 'text-muted'}>{item.headline}</span>
            </li>
          ))}
        </ul>

        <Link href="/news" className="text-brand-600 shrink-0 text-sm font-medium hover:underline">
          {LATEST_NEWS_SECTION_LINK_TEXT}
        </Link>
      </div>
    </section>
  );
}
