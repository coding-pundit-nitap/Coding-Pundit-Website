'use client';

import { useState } from 'react';

import { Button } from '@pundit/ui';

import { AuthNotice, requestPasswordReset } from '@/features/auth';
import { ApiRequestError } from '@/lib/api';

import {
  PASSWORD_CARD_ACTION,
  PASSWORD_CARD_DESCRIPTION,
  PASSWORD_CARD_ERROR,
  PASSWORD_CARD_PENDING,
  PASSWORD_CARD_SUCCESS,
  PASSWORD_CARD_TITLE,
} from './ProfileSettingsSection.constants';
import type { PasswordCardProps, ProfileNotice } from './ProfileSettingsSection.interface';

export function PasswordCard({ email }: PasswordCardProps) {
  const [isSending, setIsSending] = useState(false);
  const [notice, setNotice] = useState<ProfileNotice | null>(null);

  async function handleSend() {
    setNotice(null);
    setIsSending(true);

    try {
      await requestPasswordReset(email);
      setNotice({ message: PASSWORD_CARD_SUCCESS, tone: 'info' });
    } catch (error) {
      setNotice({
        message: error instanceof ApiRequestError ? error.message : PASSWORD_CARD_ERROR,
        tone: 'error',
      });
    } finally {
      setIsSending(false);
    }
  }

  return (
    <section
      aria-labelledby="password-title"
      className="border-border bg-card rounded-card mt-6 flex flex-col gap-4 border p-6 shadow-sm sm:p-8"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 id="password-title" className="text-xl font-semibold tracking-tight">
            {PASSWORD_CARD_TITLE}
          </h2>
          <p className="text-muted-foreground mt-1 text-sm">{PASSWORD_CARD_DESCRIPTION}</p>
        </div>
        <Button
          variant="outline"
          className="w-fit"
          onClick={handleSend}
          disabled={isSending || notice?.tone === 'info'}
        >
          {isSending ? PASSWORD_CARD_PENDING : PASSWORD_CARD_ACTION}
        </Button>
      </div>
      {notice && <AuthNotice message={notice.message} tone={notice.tone} />}
    </section>
  );
}
