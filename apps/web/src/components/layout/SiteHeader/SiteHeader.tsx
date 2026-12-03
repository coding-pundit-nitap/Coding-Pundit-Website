import Link from 'next/link';

import { primaryNav } from '@/config/navigation.config';
import { siteConfig } from '@/config/site.config';

export function SiteHeader() {
  return (
    <header className="border-border bg-surface/95 sticky top-0 z-50 border-b backdrop-blur-md">
      <nav
        aria-label="Primary"
        className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-4"
      >
        <Link href="/" className="text-foreground text-lg font-bold tracking-tight">
          {siteConfig.shortName}
        </Link>

        <div className="flex flex-wrap items-center gap-5">
          <ul className="flex items-center gap-5">
            {primaryNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-muted hover:text-brand-600 text-sm font-medium transition-colors"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="text-brand-600 hover:bg-brand-50 rounded-lg px-4 py-2 text-sm font-semibold transition-colors"
            >
              Login
            </Link>

            <Link
              href="/signup"
              className="bg-brand-500 hover:bg-brand-600 rounded-lg px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors"
            >
              Sign Up
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
}
