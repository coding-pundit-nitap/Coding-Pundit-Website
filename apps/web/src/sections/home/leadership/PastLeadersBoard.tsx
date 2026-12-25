import { EmptyState } from '@pundit/ui';

import {
  PAST_LEADERS_DESCRIPTION,
  PAST_LEADERS_EMPTY_TITLE,
  PAST_LEADERS_TITLE,
} from './LeadershipSection.constants';
import type { PastLeadersProps } from './LeadershipSection.interface';
import { PastLeadersList } from './PastLeadersList';
import { PastLeadersTable } from './PastLeadersTable';

export function PastLeadersBoard({ terms }: PastLeadersProps) {
  return (
    <div
      id="past-leaders"
      className="border-border reveal mt-12 grid gap-6 border-t pt-10 lg:grid-cols-[1fr_2.2fr] lg:gap-12"
    >
      <div>
        <h3 className="text-foreground text-2xl font-semibold tracking-tight">
          {PAST_LEADERS_TITLE}
        </h3>
        <p className="text-muted-foreground mt-2 text-sm leading-6">{PAST_LEADERS_DESCRIPTION}</p>
      </div>

      {terms.length === 0 ? (
        <EmptyState title={PAST_LEADERS_EMPTY_TITLE} className="justify-center py-8" />
      ) : (
        <div>
          <PastLeadersList terms={terms} />
          <PastLeadersTable terms={terms} />
        </div>
      )}
    </div>
  );
}
