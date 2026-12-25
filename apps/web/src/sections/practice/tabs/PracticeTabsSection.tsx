import { ContentColumn, PageHeader } from '@/components';

import { PracticeTabsNav } from './PracticeTabsNav';
import {
  PRACTICE_DESCRIPTION,
  PRACTICE_EYEBROW,
  PRACTICE_TITLE,
} from './PracticeTabsSection.constants';
import type { PracticeTabsProps } from './PracticeTabsSection.interface';

export function PracticeTabsSection({ activeTab }: PracticeTabsProps) {
  return (
    <>
      <PageHeader
        size="compact"
        eyebrow={PRACTICE_EYEBROW}
        title={PRACTICE_TITLE}
        description={PRACTICE_DESCRIPTION}
      />
      <ContentColumn>
        <PracticeTabsNav activeTab={activeTab} />
      </ContentColumn>
    </>
  );
}
