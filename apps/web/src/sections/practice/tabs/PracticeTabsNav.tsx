'use client';

import type { Route } from 'next';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useEffect, useRef } from 'react';

import { cn } from '@pundit/ui';

import {
  PRACTICE_DEFAULT_TAB,
  PRACTICE_TABS,
  PRACTICE_TABS_LABEL,
} from './PracticeTabsSection.constants';
import type { PracticeTabsProps } from './PracticeTabsSection.interface';
import type { PracticeTab } from './PracticeTabsSection.types';

export function PracticeTabsNav({ activeTab }: PracticeTabsProps) {
  const navRef = useRef<HTMLElement>(null);
  const searchParams = useSearchParams();

  useEffect(() => {
    const nav = navRef.current;
    const active = nav?.querySelector<HTMLElement>('[aria-current="page"]');

    if (nav && active) {
      nav.scrollLeft = active.offsetLeft - (nav.clientWidth - active.clientWidth) / 2;
    }
  }, [activeTab]);

  function getTabHref(tab: PracticeTab): Route {
    const params = new URLSearchParams(searchParams);

    params.delete('page');
    if (tab === PRACTICE_DEFAULT_TAB) params.delete('tab');
    else params.set('tab', tab);

    const query = params.toString();

    return `/practice${query ? `?${query}` : ''}` as Route;
  }

  return (
    <nav
      ref={navRef}
      aria-label={PRACTICE_TABS_LABEL}
      className="border-border relative flex gap-1 overflow-x-auto border-b"
    >
      {PRACTICE_TABS.map(({ id, label }) => (
        <Link
          key={id}
          href={getTabHref(id)}
          scroll={false}
          aria-current={id === activeTab ? 'page' : undefined}
          className={cn(
            'focus-visible:bg-muted shrink-0 border-b-2 px-4 py-3 text-sm font-medium transition-colors focus-visible:outline-none',
            id === activeTab
              ? 'border-primary text-primary'
              : 'text-muted-foreground hover:text-foreground border-transparent',
          )}
        >
          {label}
        </Link>
      ))}
    </nav>
  );
}
