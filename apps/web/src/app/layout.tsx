import type { Metadata } from 'next';
import { Geist, Geist_Mono, Space_Grotesk } from 'next/font/google';
import type { ReactNode } from 'react';

import {
  InlineScript,
  MAIN_CONTENT_ID,
  PRELOADER_SCRIPT,
  SiteFooter,
  SkipLink,
} from '@/components';
import { siteConfig } from '@/config';
import { AuthAwareSiteHeader, SIGNED_IN_SCRIPT } from '@/features/auth';
import { SiteSearch } from '@/features/search';
import { env } from '@/lib/env';

import './globals.css';

const geistSans = Geist({ subsets: ['latin'], variable: '--font-geist-sans' });
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' });
const spaceGrotesk = Space_Grotesk({ subsets: ['latin'], variable: '--font-space-grotesk' });

export const metadata: Metadata = {
  metadataBase: new URL(env.siteUrl),
  title: {
    default: `${siteConfig.name} · NIT Arunachal Pradesh`,
    template: `%s · ${siteConfig.name}`,
  },
  description: siteConfig.description,
  openGraph: {
    siteName: siteConfig.name,
    type: 'website',
  },
};

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${spaceGrotesk.variable}`}
    >
      <head>
        <InlineScript html={PRELOADER_SCRIPT} />
        <InlineScript html={SIGNED_IN_SCRIPT} />
      </head>
      <body className="flex min-h-screen flex-col">
        <SkipLink />
        <AuthAwareSiteHeader search={<SiteSearch />} />
        <main id={MAIN_CONTENT_ID} tabIndex={-1} className="flex-1 outline-none">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
