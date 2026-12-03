'use client';

import type { ReactNode } from 'react';
import { usePathname } from 'next/navigation';

import { SiteHeader, SiteFooter } from '@/components/layout';

interface ConditionalLayoutProps {
  children: ReactNode;
}

export default function ConditionalLayout({ children }: ConditionalLayoutProps) {
  const pathname = usePathname();

  const isCommunityPage = pathname === '/community' || pathname.startsWith('/community/');

  return (
    <>
      {!isCommunityPage && <SiteHeader />}

      <main className="flex-1">{children}</main>

      {!isCommunityPage && <SiteFooter />}
    </>
  );
}
