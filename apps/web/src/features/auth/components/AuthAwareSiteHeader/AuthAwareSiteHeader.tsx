'use client';

import { usePathname, useRouter } from 'next/navigation';
import { Suspense, useEffect, useState } from 'react';

import { SiteHeader } from '@/components/layout/SiteHeader';
import type { CurrentUser } from '@pundit/contracts';

import { SESSION_CHANGED_EVENT } from '../../constants';
import { logoutAccount } from '../../lib/auth-api';
import { announceSessionChange, getActiveSession } from '../../lib/session';
import { ReturnPathTracker } from '../ReturnPathTracker';

import type { AuthAwareSiteHeaderProps } from './AuthAwareSiteHeader.interface';

export function AuthAwareSiteHeader({ search }: AuthAwareSiteHeaderProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [currentUser, setCurrentUser] = useState<CurrentUser | null>(null);
  const [isSessionLoading, setIsSessionLoading] = useState(true);
  const [sessionError, setSessionError] = useState<string | null>(null);

  useEffect(() => {
    let isCurrent = true;

    const loadUser = () =>
      getActiveSession()
        .then((user) => {
          if (isCurrent) setCurrentUser(user);
        })
        .catch(() => undefined)
        .finally(() => {
          if (isCurrent) setIsSessionLoading(false);
        });

    void loadUser();
    window.addEventListener(SESSION_CHANGED_EVENT, loadUser);

    return () => {
      isCurrent = false;
      window.removeEventListener(SESSION_CHANGED_EVENT, loadUser);
    };
  }, [pathname]);

  const handleLogout = async (): Promise<boolean> => {
    setSessionError(null);

    try {
      await logoutAccount();
      setCurrentUser(null);
      announceSessionChange();
      router.push('/');
      return true;
    } catch {
      setSessionError('Could not sign out. Please try again.');
      return false;
    }
  };

  return (
    <>
      <Suspense>
        <ReturnPathTracker />
      </Suspense>
      <SiteHeader
        currentUser={currentUser}
        isSessionLoading={isSessionLoading}
        onLogout={handleLogout}
        sessionError={sessionError}
        search={search}
      />
    </>
  );
}
