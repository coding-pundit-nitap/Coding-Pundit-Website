import { PRACTICE_DEFAULT_TAB, PRACTICE_TABS } from './PracticeTabsSection.constants';
import type { PracticeTab } from './PracticeTabsSection.types';

export function parsePracticeTab(value: string | string[] | undefined): PracticeTab {
  const id = [value].flat()[0];

  return PRACTICE_TABS.find((tab) => tab.id === id)?.id ?? PRACTICE_DEFAULT_TAB;
}
