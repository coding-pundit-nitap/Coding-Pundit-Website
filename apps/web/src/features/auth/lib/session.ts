import type { CurrentUser } from '@pundit/contracts';

import { ApiRequestError, refreshSession } from '@/lib/api';

import { SESSION_CHANGED_EVENT, SIGNED_IN_STORAGE_KEY } from '../constants';

import { getCurrentUser } from './auth-api';

let pendingSession: Promise<CurrentUser | null> | null = null;

async function getUserIfSignedIn(request: () => Promise<CurrentUser>): Promise<CurrentUser | null> {
  try {
    return await request();
  } catch (error) {
    if (error instanceof ApiRequestError && error.status === 401) return null;

    throw error;
  }
}

function rememberSignedIn(isSignedIn: boolean): void {
  document.documentElement.toggleAttribute('data-signed-in', isSignedIn);

  try {
    if (isSignedIn) localStorage.setItem(SIGNED_IN_STORAGE_KEY, 'true');
    else localStorage.removeItem(SIGNED_IN_STORAGE_KEY);
  } catch {
    return;
  }
}

async function loadSession(): Promise<CurrentUser | null> {
  return (
    (await getUserIfSignedIn(getCurrentUser)) ??
    (await getUserIfSignedIn(refreshSession)) ??
    (await getUserIfSignedIn(getCurrentUser))
  );
}

export function getActiveSession(): Promise<CurrentUser | null> {
  if (pendingSession) return pendingSession;

  const session = loadSession()
    .then((user) => {
      if (pendingSession === session) rememberSignedIn(user !== null);

      return user;
    })
    .finally(() => {
      if (pendingSession === session) pendingSession = null;
    });

  pendingSession = session;

  return session;
}

export function announceSessionChange(): void {
  pendingSession = null;
  window.dispatchEvent(new Event(SESSION_CHANGED_EVENT));
}
