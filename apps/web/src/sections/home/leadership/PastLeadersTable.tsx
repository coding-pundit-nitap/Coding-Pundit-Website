import { LEADERSHIP_ROLES } from '@/features/leadership';

import {
  LEADERSHIP_SESSION_LABEL,
  PAST_LEADERS_CAPTION,
  PAST_LEADERS_MISSING_NAME,
} from './LeadershipSection.constants';
import type { PastLeadersProps } from './LeadershipSection.interface';

export function PastLeadersTable({ terms }: PastLeadersProps) {
  return (
    <div className="rounded-card border-border bg-card hidden overflow-hidden border shadow-[0_1px_2px_rgb(0_0_0/0.04)] sm:block">
      <table className="w-full table-fixed border-collapse text-left">
        <caption className="sr-only">{PAST_LEADERS_CAPTION}</caption>
        <thead>
          <tr className="border-border bg-muted/40 text-muted-foreground border-b font-mono text-xs uppercase tracking-[0.12em]">
            <th scope="col" className="w-36 px-6 py-3.5 font-medium">
              {LEADERSHIP_SESSION_LABEL}
            </th>
            {LEADERSHIP_ROLES.map(({ key, label }) => (
              <th key={key} scope="col" className="px-4 py-3.5 font-medium">
                {label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-border divide-y">
          {terms.map((term) => (
            <tr key={term.session} className="hover:bg-muted/40 transition-colors duration-200">
              <th
                scope="row"
                className="text-primary whitespace-nowrap px-6 py-4 font-mono text-sm font-medium"
              >
                {term.session}
              </th>
              {LEADERSHIP_ROLES.map(({ key }) => (
                <td key={key} className="text-foreground break-words px-4 py-4 font-medium">
                  {term[key]?.name ?? PAST_LEADERS_MISSING_NAME}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
