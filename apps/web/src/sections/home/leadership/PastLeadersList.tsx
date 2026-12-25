import { Card } from '@pundit/ui';

import { LEADERSHIP_ROLES } from '@/features/leadership';

import { PAST_LEADERS_MISSING_NAME } from './LeadershipSection.constants';
import type { PastLeadersProps } from './LeadershipSection.interface';

export function PastLeadersList({ terms }: PastLeadersProps) {
  return (
    <ul className="flex flex-col gap-4 sm:hidden">
      {terms.map((term) => (
        <li key={term.session}>
          <Card className="p-5">
            <h4 className="text-primary font-mono text-sm font-medium">{term.session}</h4>
            <dl className="mt-3 flex flex-col gap-2 text-sm">
              {LEADERSHIP_ROLES.map(({ key, label }) => (
                <div key={key} className="flex justify-between gap-4">
                  <dt className="text-muted-foreground shrink-0">{label}</dt>
                  <dd className="text-foreground min-w-0 break-words text-right font-medium">
                    {term[key]?.name ?? PAST_LEADERS_MISSING_NAME}
                  </dd>
                </div>
              ))}
            </dl>
          </Card>
        </li>
      ))}
    </ul>
  );
}
