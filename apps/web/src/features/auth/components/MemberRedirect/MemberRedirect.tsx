'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

import { getReturnPath } from '../../lib/return-path';
import { getActiveSession } from '../../lib/session';

export function MemberRedirect() {
  const router = useRouter();

  useEffect(() => {
    let isCurrent = true;

    getActiveSession()
      .then((user) => {
        if (isCurrent && user) router.replace(getReturnPath());
      })
      .catch(() => undefined);

    return () => {
      isCurrent = false;
    };
  }, [router]);

  return null;
}
