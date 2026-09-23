import { Button } from '@pundit/ui';

import { siteConfig } from '@/config/site.config';

export function HeroSection() {
  return (
    <section className="border-border border-b px-6 py-20">
      <div className="mx-auto flex max-w-5xl flex-col items-start gap-6">
        <p className="text-brand-600 text-sm font-medium uppercase tracking-wide">
          {siteConfig.institute}
        </p>

        <h1 className="text-foreground max-w-3xl text-4xl font-bold sm:text-5xl">
          {siteConfig.name}
        </h1>

        <p className="text-muted max-w-2xl text-lg">{siteConfig.description}</p>

        <Button size="lg">Join the club</Button>
      </div>
    </section>
  );
}
