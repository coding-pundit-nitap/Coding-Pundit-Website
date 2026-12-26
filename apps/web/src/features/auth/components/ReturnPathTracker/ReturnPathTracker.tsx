'use client';

import { usePathname, useSearchParams } from 'next/navigation';
import { useEffect } from 'react';

import { rememberReturnPath } from '../../lib/return-path';

export function ReturnPathTracker() {
  const pathname = usePathname();
  const query = useSearchParams().toString();

  useEffect(() => rememberReturnPath(pathname, query), [pathname, query]);

  return null;
}
