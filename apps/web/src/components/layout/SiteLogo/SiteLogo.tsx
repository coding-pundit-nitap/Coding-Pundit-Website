import Link from 'next/link';

import { siteConfig } from '@/config';
import type { SiteLogoProps } from './SiteLogo.interface';

export function SiteLogo({ tone = 'dark' }: SiteLogoProps) {
  return (
    <Link href="/" className="group flex items-center gap-2.5" aria-label={siteConfig.name}>
      <span className="bg-primary text-primary-foreground shadow-primary/30 flex size-9 items-center justify-center rounded-xl font-mono text-sm font-semibold shadow-lg transition-transform duration-500 group-hover:rotate-[-8deg]">
        {'</>'}
      </span>
      <span
        className={`text-[0.95rem] font-semibold tracking-tight ${tone === 'light' ? 'text-ink-foreground' : 'text-foreground'}`}
      >
        {siteConfig.shortName}
      </span>
    </Link>
  );
}
