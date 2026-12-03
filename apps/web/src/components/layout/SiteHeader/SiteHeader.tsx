'use client';

import { Menu, X } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

import { buttonVariants, cn } from '@pundit/ui';

import { accountNav, primaryNav } from '@/config';

import { ContentColumn } from '../ContentColumn';
import { SiteLogo } from '../SiteLogo';

export function SiteHeader() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMenu = () => setIsMenuOpen(false);
  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href));

  return (
    <header
      className={cn(
        'sticky top-0 z-50 border-b transition-all duration-500',
        isScrolled || isMenuOpen
          ? 'border-border bg-background/80 backdrop-blur-xl'
          : 'border-transparent bg-transparent',
      )}
    >
      <ContentColumn className="flex h-16 items-center justify-between gap-6">
        <SiteLogo />

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {primaryNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? 'page' : undefined}
                  className={cn(
                    'rounded-full px-4 py-2 text-sm transition-colors',
                    isActive(item.href)
                      ? 'bg-secondary text-secondary-foreground font-medium'
                      : 'text-muted-foreground hover:text-foreground',
                  )}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <Link
            href={accountNav.login.href}
            className={buttonVariants({ variant: 'ghost', size: 'sm' })}
          >
            {accountNav.login.label}
          </Link>
          <Link href={accountNav.signup.href} className={buttonVariants({ size: 'sm' })}>
            {accountNav.signup.label}
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setIsMenuOpen((open) => !open)}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          className={cn(buttonVariants({ variant: 'ghost', size: 'icon' }), 'md:hidden')}
        >
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </ContentColumn>

      {isMenuOpen && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="border-border motion-safe:animate-fade-in border-t md:hidden"
        >
          <ContentColumn className="flex flex-col gap-1 py-4">
            {primaryNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                aria-current={isActive(item.href) ? 'page' : undefined}
                className={cn(
                  'rounded-xl px-4 py-3 text-sm',
                  isActive(item.href) ? 'bg-secondary font-medium' : 'text-muted-foreground',
                )}
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-3 grid grid-cols-2 gap-2">
              <Link
                href={accountNav.login.href}
                onClick={closeMenu}
                className={buttonVariants({ variant: 'outline' })}
              >
                {accountNav.login.label}
              </Link>
              <Link href={accountNav.signup.href} onClick={closeMenu} className={buttonVariants()}>
                {accountNav.signup.label}
              </Link>
            </div>
          </ContentColumn>
        </nav>
      )}
    </header>
  );
}
