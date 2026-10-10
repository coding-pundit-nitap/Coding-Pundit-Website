import Link from 'next/link';

import { primaryNav } from '@/config/navigation.config';
import { siteConfig } from '@/config/site.config';

export function SiteHeader() {
  return (
    <header className="border-border bg-surface border-b">
      <nav
        aria-label="Primary"
        className="mx-auto flex max-w-5xl items-center justify-between px-2 py-4"
      >
        <Link href="/" className="text-foreground font-semibold">
          {siteConfig.shortName}
        </Link>

        <ul className="flex items-center gap-6">
          {primaryNav.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="text-muted text-medium font-medium hover:text-gray-300"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
