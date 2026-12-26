import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

import { buttonVariants, cn } from '@pundit/ui';

import { ContentColumn } from '@/components';

import {
  JOIN_DESCRIPTION,
  JOIN_LINK_LABEL,
  JOIN_MEMBER_LINK_LABEL,
  JOIN_TITLE,
  JOIN_TITLE_ACCENT,
} from './JoinSection.constants';

export function JoinSection() {
  return (
    <section aria-labelledby="join-title" className="pb-16 sm:pb-24">
      <ContentColumn>
        <div className="reveal bg-ink text-ink-foreground relative isolate flex flex-col gap-8 overflow-hidden rounded-[2rem] p-8 shadow-2xl sm:p-12 lg:flex-row lg:items-center lg:justify-between lg:p-16">
          <div className="bg-primary/45 pointer-events-none absolute -right-20 -top-40 -z-10 size-[30rem] rounded-full blur-3xl" />
          <div className="grain pointer-events-none absolute inset-0 -z-10" />

          <div>
            <h2
              id="join-title"
              className="text-balance text-3xl font-semibold leading-tight tracking-tight sm:text-5xl"
            >
              {JOIN_TITLE}
              <span className="text-ink-foreground/60 block">{JOIN_TITLE_ACCENT}</span>
            </h2>
            <p className="text-ink-foreground/70 mt-4 leading-7 sm:text-lg">{JOIN_DESCRIPTION}</p>
          </div>

          <Link
            href="/signup"
            className={cn(
              buttonVariants({ variant: 'light', size: 'lg' }),
              'signed-in:hidden group w-fit',
            )}
          >
            {JOIN_LINK_LABEL}
            <ArrowRight className="transition-transform group-hover:translate-x-1" />
          </Link>
          <Link
            href="/community"
            className={cn(
              buttonVariants({ variant: 'light', size: 'lg' }),
              'signed-in:inline-flex group hidden w-fit',
            )}
          >
            {JOIN_MEMBER_LINK_LABEL}
            <ArrowRight className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </ContentColumn>
    </section>
  );
}
