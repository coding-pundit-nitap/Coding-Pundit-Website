'use client';

import type { Route } from 'next';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';

const TABS = [
  { id: 'problems', label: 'Problem Set' },
  { id: 'progress', label: 'My Progress' },
  { id: 'bookmarks', label: 'Bookmarks' },
  { id: 'submissions', label: 'Submissions' },
] as const;

export type PracticeTab = (typeof TABS)[number]['id'];

interface PracticeTabsProps {
  activeTab: PracticeTab;
}

export function PracticeTabs({ activeTab }: PracticeTabsProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  function changeTab(tab: PracticeTab) {
    const params = new URLSearchParams(searchParams.toString());

    params.delete('page');

    if (tab === 'problems') params.delete('tab');
    else params.set('tab', tab);

    const query = params.toString();
    router.push(`${pathname}${query ? `?${query}` : ''}` as Route, { scroll: false });
  }

  return (
    <div className="border-border border-b">
      <div role="tablist" aria-label="Practice sections" className="flex gap-2 overflow-x-auto">
        {TABS.map((tab) => {
          const active = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => changeTab(tab.id)}
              className={`shrink-0 border-b-2 px-4 py-3 text-sm font-medium transition-colors ${
                active
                  ? 'border-primary text-primary'
                  : 'text-muted-foreground hover:text-foreground border-transparent'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
