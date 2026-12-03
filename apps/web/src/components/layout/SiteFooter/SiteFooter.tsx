import { ArrowUpRight, Mail } from 'lucide-react';
import Link from 'next/link';

import { footerNav, siteConfig } from '@/config';

import { ContentColumn } from '../ContentColumn';
import { SiteLogo } from '../SiteLogo';

export function SiteFooter() {
  return (
    <footer className="bg-ink text-ink-foreground relative overflow-hidden">
      <div className="bg-primary/25 pointer-events-none absolute -top-32 right-0 size-96 rounded-full blur-3xl" />

      <ContentColumn className="relative grid gap-12 py-16 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div className="flex flex-col gap-5">
          <SiteLogo tone="light" />
          <p className="text-ink-foreground/60 max-w-xs text-sm leading-6">
            {siteConfig.description}
          </p>
        </div>

        {footerNav.map((group) => (
          <nav key={group.title} aria-label={group.title} className="flex flex-col gap-4">
            <h2 className="text-ink-foreground/40 font-mono text-xs uppercase tracking-[0.2em]">
              {group.title}
            </h2>
            <ul className="flex flex-col gap-2.5 text-sm">
              {group.items.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-ink-foreground/75 hover:text-ink-foreground transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <div className="flex flex-col gap-4">
          <h2 className="text-ink-foreground/40 font-mono text-xs uppercase tracking-[0.2em]">
            Contact
          </h2>
          <ul className="flex flex-col gap-2.5 text-sm">
            <li>
              <a
                href={`mailto:${siteConfig.contactEmail}`}
                className="text-ink-foreground/75 hover:text-ink-foreground inline-flex items-center gap-2 transition-colors"
              >
                <Mail className="size-4" />
                {siteConfig.contactEmail}
              </a>
            </li>
            <li>
              <a
                href={siteConfig.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink-foreground/75 hover:text-ink-foreground inline-flex items-center gap-1 transition-colors"
              >
                GitHub
                <ArrowUpRight className="size-3.5" />
              </a>
            </li>
          </ul>
        </div>
      </ContentColumn>

      <ContentColumn className="border-ink-foreground/10 text-ink-foreground/45 relative flex flex-col gap-2 border-t py-6 text-xs sm:flex-row sm:justify-between">
        <p>
          © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
        </p>
        <p>{siteConfig.institute}</p>
      </ContentColumn>
    </footer>
  );
}
