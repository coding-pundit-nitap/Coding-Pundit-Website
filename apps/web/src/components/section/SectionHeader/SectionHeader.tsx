import { cn } from '@pundit/ui';

import type { SectionHeaderProps } from './SectionHeader.interface';

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'start',
  action,
}: SectionHeaderProps) {
  const centered = align === 'center';

  return (
    <div
      className={cn(
        'reveal mb-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between',
        centered && 'items-center text-center sm:flex-col sm:items-center',
      )}
    >
      <div className={cn('max-w-2xl', centered && 'mx-auto')}>
        <p
          className={cn(
            'text-primary flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.2em]',
            centered && 'justify-center',
          )}
        >
          <span className="bg-primary size-1.5 rounded-full" />
          {eyebrow}
        </p>
        <h2 className="text-foreground mt-4 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
          {title}
        </h2>
        {description && (
          <p className="text-muted-foreground mt-4 text-pretty leading-7">{description}</p>
        )}
      </div>
      {action}
    </div>
  );
}
