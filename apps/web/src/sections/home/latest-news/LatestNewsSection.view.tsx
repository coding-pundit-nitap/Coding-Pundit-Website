'use client';

import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

import { ContentColumn } from '@/components';

import {
  LATEST_NEWS_SECTION_LABEL,
  LATEST_NEWS_SECTION_LINK_TEXT,
} from './LatestNewsSection.constants';
import type { LatestNewsViewProps } from './LatestNewsSection.interface';

export function LatestNewsView({ items }: LatestNewsViewProps) {
  const [isPaused, setIsPaused] = useState(false);

  return (
    <section aria-label={LATEST_NEWS_SECTION_LABEL} className="border-border bg-card border-y">
      <ContentColumn className="flex flex-col gap-4 py-5 sm:flex-row sm:items-center sm:gap-8">
        <p className="text-primary flex shrink-0 items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.2em]">
          <span className="relative flex size-2">
            <span className="bg-primary absolute inline-flex size-full rounded-full opacity-60 motion-safe:animate-ping" />
            <span className="bg-primary relative inline-flex size-2 rounded-full" />
          </span>
          {LATEST_NEWS_SECTION_LABEL}
        </p>

        <ul
          className="flex flex-col gap-1.5 sm:flex-1"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {items.map((item) => (
            <li key={item.id} className="flex items-baseline gap-3 text-sm">
              <span className="text-muted-foreground shrink-0 font-mono text-xs tabular-nums">
                {item.publishedLabel}
              </span>
              <span
                className={`truncate transition-colors ${isPaused ? 'text-foreground' : 'text-muted-foreground'}`}
              >
                {item.headline}
              </span>
            </li>
          ))}
        </ul>

        <Link
          href="/news"
          className="text-primary group inline-flex shrink-0 items-center gap-1 text-sm font-medium"
        >
          {LATEST_NEWS_SECTION_LINK_TEXT}
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </ContentColumn>
    </section>
  );
}
