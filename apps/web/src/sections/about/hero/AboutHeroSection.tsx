import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

import { buttonVariants, cn } from '@pundit/ui';

import { PageHeader } from '@/components';

import {
  ABOUT_HERO_DESCRIPTION,
  ABOUT_HERO_EYEBROW,
  ABOUT_HERO_MEMBER_CTA,
  ABOUT_HERO_PRIMARY_CTA,
  ABOUT_HERO_SECONDARY_CTA,
  ABOUT_HERO_TITLE,
} from './AboutHeroSection.constants';

export function AboutHeroSection() {
  return (
    <PageHeader
      eyebrow={ABOUT_HERO_EYEBROW}
      title={ABOUT_HERO_TITLE}
      description={ABOUT_HERO_DESCRIPTION}
    >
      <div className="flex flex-wrap justify-center gap-3">
        <Link href="/signup" className={cn(buttonVariants({ size: 'lg' }), 'signed-in:hidden')}>
          {ABOUT_HERO_PRIMARY_CTA}
          <ArrowRight />
        </Link>
        <Link
          href="/community"
          className={cn(buttonVariants({ size: 'lg' }), 'signed-in:inline-flex hidden')}
        >
          {ABOUT_HERO_MEMBER_CTA}
          <ArrowRight />
        </Link>
        <Link
          href="/about#our-story"
          className={buttonVariants({ variant: 'outline', size: 'lg' })}
        >
          {ABOUT_HERO_SECONDARY_CTA}
        </Link>
      </div>
    </PageHeader>
  );
}
