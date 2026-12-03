import { ArrowRight, Sparkles } from 'lucide-react';
import Link from 'next/link';

import { buttonVariants } from '@pundit/ui';

import { ContentColumn } from '@/components';
import { siteConfig } from '@/config';

import {
  HERO_BADGE,
  HERO_CODE_INDENT_REM,
  HERO_CODE_LINES,
  HERO_CODE_TONE_CLASSES,
  HERO_PRIMARY_CTA,
  HERO_SECONDARY_CTA,
} from './HeroSection.constants';

export function HeroSection() {
  return (
    <section className="relative isolate -mt-16 overflow-hidden pt-16">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,var(--color-border)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-border)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black,transparent)]" />
      <div className="bg-primary/20 motion-safe:animate-fade-in pointer-events-none absolute -top-48 left-1/4 -z-10 size-[40rem] rounded-full blur-3xl" />
      <div className="bg-gold/20 motion-safe:animate-fade-in pointer-events-none absolute -right-40 top-40 -z-10 size-[28rem] rounded-full blur-3xl" />

      <ContentColumn className="grid items-center gap-16 py-20 sm:py-28 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <p className="border-border bg-card/70 text-muted-foreground motion-safe:animate-fade-up inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-medium shadow-sm backdrop-blur">
            <Sparkles className="text-primary size-3.5" />
            {HERO_BADGE}
          </p>

          <h1 className="text-foreground motion-safe:animate-fade-up mt-8 text-balance text-5xl font-semibold tracking-tighter [animation-delay:100ms] sm:text-6xl lg:text-7xl">
            {siteConfig.name}
            <span className="from-primary to-primary/60 block bg-gradient-to-r via-emerald-500 bg-clip-text pb-2 text-transparent">
              {siteConfig.tagline}
            </span>
          </h1>

          <p className="text-muted-foreground motion-safe:animate-fade-up mt-6 max-w-xl text-pretty text-lg leading-8 [animation-delay:200ms]">
            {siteConfig.description}
          </p>

          <div className="motion-safe:animate-fade-up mt-10 flex flex-wrap gap-3 [animation-delay:300ms]">
            <Link href="/signup" className={buttonVariants({ size: 'lg' })}>
              {HERO_PRIMARY_CTA}
              <ArrowRight />
            </Link>
            <Link href="/events" className={buttonVariants({ variant: 'outline', size: 'lg' })}>
              {HERO_SECONDARY_CTA}
            </Link>
          </div>
        </div>

        <div className="motion-safe:animate-fade-up relative [animation-delay:400ms]">
          <div className="motion-safe:animate-float">
            <div className="from-primary/40 to-gold/30 absolute -inset-px rounded-[1.6rem] bg-gradient-to-br blur-xl" />
            <div className="bg-ink relative overflow-hidden rounded-3xl shadow-2xl ring-1 ring-white/10">
              <div className="flex items-center gap-2 border-b border-white/10 px-5 py-4">
                <span className="size-3 rounded-full bg-white/15" />
                <span className="size-3 rounded-full bg-white/15" />
                <span className="size-3 rounded-full bg-white/15" />
                <span className="text-ink-foreground/40 ml-3 font-mono text-xs">pundit.ts</span>
              </div>
              <pre className="overflow-x-auto p-6 font-mono text-sm leading-7 sm:p-8">
                {HERO_CODE_LINES.map((line) => (
                  <div
                    key={line.id}
                    style={{ paddingLeft: `${line.indent * HERO_CODE_INDENT_REM}rem` }}
                  >
                    {line.tokens.map((token) => (
                      <span key={token.text} className={HERO_CODE_TONE_CLASSES[token.tone]}>
                        {token.text}
                      </span>
                    ))}
                  </div>
                ))}
                <span className="bg-primary mt-1 inline-block h-5 w-2 motion-safe:animate-pulse" />
              </pre>
            </div>
          </div>
        </div>
      </ContentColumn>
    </section>
  );
}
