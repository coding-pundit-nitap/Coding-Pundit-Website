import { cn } from '@pundit/ui';

import type { EventFactProps } from './EventDetailSection.interface';

export function EventFact({ icon: Icon, label, className, children }: EventFactProps) {
  return (
    <div className={cn('relative pl-7', className)}>
      <dt className="text-foreground font-medium">
        <Icon aria-hidden="true" className="text-primary absolute left-0 top-0.5 size-4" />
        {label}
      </dt>
      <dd>{children}</dd>
    </div>
  );
}
