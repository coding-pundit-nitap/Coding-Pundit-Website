import Image from 'next/image';

import { siteConfig } from '@/config';

import { BRAND_PANEL_PHOTO } from './BrandPanelSection.constants';

export function BrandPanelSection() {
  return (
    <aside className="bg-ink text-ink-foreground relative isolate hidden overflow-hidden rounded-[2rem] p-12 shadow-2xl lg:flex lg:min-h-[38rem] lg:flex-col lg:justify-end">
      <div className="absolute inset-x-0 top-0 -z-10 h-[64%]">
        <Image
          src={BRAND_PANEL_PHOTO.src}
          alt={BRAND_PANEL_PHOTO.alt}
          fill
          sizes="34rem"
          className="object-cover"
        />
        <div className="from-ink absolute inset-0 bg-gradient-to-t to-transparent to-45%" />
      </div>
      <div className="bg-primary/40 absolute -bottom-40 -right-24 -z-10 size-80 rounded-full blur-3xl" />
      <p className="text-gold font-mono text-xs uppercase tracking-[0.2em]">{siteConfig.name}</p>
      <p className="mt-4 text-balance text-4xl font-semibold leading-tight tracking-tight">
        {siteConfig.tagline}
      </p>
      <p className="text-ink-foreground/70 mt-4 max-w-sm leading-7">{siteConfig.description}</p>
    </aside>
  );
}
