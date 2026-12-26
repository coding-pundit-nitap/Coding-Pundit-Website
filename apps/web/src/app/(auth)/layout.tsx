import type { ReactNode } from 'react';

import { ContentColumn } from '@/components';
import { BrandPanelSection } from '@/sections/auth/brand-panel';

interface AuthLayoutProps {
  children: ReactNode;
}

export default function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <ContentColumn className="grid items-center gap-12 py-16 lg:grid-cols-2 lg:py-24">
      <BrandPanelSection />
      <div className="motion-safe:animate-fade-up mx-auto w-full max-w-md">{children}</div>
    </ContentColumn>
  );
}
