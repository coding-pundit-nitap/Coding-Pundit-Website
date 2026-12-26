'use client';

import { useLinkStatus } from 'next/link';

import { cn } from '@pundit/ui';

import type { PendingLinkContentProps } from './PendingLinkContent.interface';

export function PendingLinkContent({ className, children }: PendingLinkContentProps) {
  const { pending } = useLinkStatus();

  return (
    <div
      className={cn(
        'transition-opacity duration-300',
        pending && 'opacity-50 delay-100',
        className,
      )}
    >
      {children}
    </div>
  );
}
