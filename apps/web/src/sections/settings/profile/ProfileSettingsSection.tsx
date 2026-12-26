'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

import type { CurrentUser } from '@pundit/contracts';

import { announceSessionChange, getActiveSession } from '@/features/auth';

import { ContactDetailsForm } from './ContactDetailsForm';
import { PasswordCard } from './PasswordCard';
import { ProfileDetailsForm } from './ProfileDetailsForm';
import { ProfilePhotoForm } from './ProfilePhotoForm';
import {
  PROFILE_DESCRIPTION,
  PROFILE_EYEBROW,
  PROFILE_LOAD_ERROR,
  PROFILE_LOADING_MESSAGE,
  PROFILE_TITLE,
} from './ProfileSettingsSection.constants';

export function ProfileSettingsSection() {
  const router = useRouter();
  const [user, setUser] = useState<CurrentUser | null>(null);
  const [hasLoadError, setHasLoadError] = useState(false);

  useEffect(() => {
    let isCurrent = true;

    getActiveSession()
      .then((session) => {
        if (!isCurrent) return;
        if (session) setUser(session);
        else router.replace('/login');
      })
      .catch(() => {
        if (isCurrent) setHasLoadError(true);
      });

    return () => {
      isCurrent = false;
    };
  }, [router]);

  function handleUpdate(updatedUser: CurrentUser) {
    setUser(updatedUser);
    announceSessionChange();
  }

  if (!user) {
    return (
      <p
        role={hasLoadError ? 'alert' : 'status'}
        className="text-muted-foreground mx-auto max-w-4xl px-5 py-20 text-sm"
      >
        {hasLoadError ? PROFILE_LOAD_ERROR : PROFILE_LOADING_MESSAGE}
      </p>
    );
  }

  return (
    <div className="mx-auto w-full max-w-4xl px-5 py-12 sm:py-16">
      <p className="text-primary font-mono text-xs uppercase tracking-[0.2em]">{PROFILE_EYEBROW}</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">{PROFILE_TITLE}</h1>
      <p className="text-muted-foreground mt-2">{PROFILE_DESCRIPTION}</p>

      <div className="border-border bg-card rounded-card mt-8 border p-6 shadow-sm sm:p-8">
        <ProfilePhotoForm user={user} onUpdate={handleUpdate} />
        <ProfileDetailsForm user={user} onUpdate={handleUpdate} />
      </div>

      <ContactDetailsForm user={user} onUpdate={handleUpdate} />
      <PasswordCard email={user.email} />
    </div>
  );
}
