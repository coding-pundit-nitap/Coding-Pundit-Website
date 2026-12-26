'use client';

import { type FormEvent, useState } from 'react';

import { Button, Input, Label } from '@pundit/ui';

import { AuthNotice, BRANCH_OPTIONS, updateMyProfile, YEAR_OPTIONS } from '@/features/auth';
import { ApiRequestError } from '@/lib/api';

import {
  PROFILE_EMAIL_HINT,
  PROFILE_MISSING_DETAIL,
  PROFILE_NAME_ERROR,
  PROFILE_NAME_MAX_LENGTH,
  PROFILE_NAME_MIN_LENGTH,
  PROFILE_SAVE_ERROR,
  PROFILE_SAVE_SUCCESS,
} from './ProfileSettingsSection.constants';
import type { ProfileFormProps, ProfileNotice } from './ProfileSettingsSection.interface';

export function ProfileDetailsForm({ user, onUpdate }: ProfileFormProps) {
  const [fullName, setFullName] = useState(user.fullName);
  const [isSaving, setIsSaving] = useState(false);
  const [notice, setNotice] = useState<ProfileNotice | null>(null);

  const details = [
    { label: 'Roll number', value: user.rollNumber },
    { label: 'Branch', value: BRANCH_OPTIONS.find(({ value }) => value === user.branch)?.label },
    { label: 'Year', value: YEAR_OPTIONS.find(({ value }) => value === user.year)?.label },
  ];

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice(null);

    if (fullName.trim().length < PROFILE_NAME_MIN_LENGTH) {
      setNotice({ message: PROFILE_NAME_ERROR, tone: 'error' });
      return;
    }

    setIsSaving(true);

    try {
      const updatedUser = await updateMyProfile({ fullName: fullName.trim() });
      onUpdate(updatedUser);
      setFullName(updatedUser.fullName);
      setNotice({ message: PROFILE_SAVE_SUCCESS, tone: 'info' });
    } catch (error) {
      setNotice({
        message: error instanceof ApiRequestError ? error.message : PROFILE_SAVE_ERROR,
        tone: 'error',
      });
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5 pt-6">
      <div className="flex flex-col gap-2">
        <Label htmlFor="fullName">Full name</Label>
        <Input
          id="fullName"
          autoComplete="name"
          value={fullName}
          onChange={(event) => setFullName(event.target.value)}
          minLength={PROFILE_NAME_MIN_LENGTH}
          maxLength={PROFILE_NAME_MAX_LENGTH}
          required
        />
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="email">Email address</Label>
        <Input
          id="email"
          value={user.email}
          readOnly
          className="bg-muted text-muted-foreground"
          aria-describedby="email-hint"
        />
        <p id="email-hint" className="text-muted-foreground text-xs">
          {PROFILE_EMAIL_HINT}
        </p>
      </div>

      <dl className="grid gap-4 sm:grid-cols-3">
        {details.map(({ label, value }) => (
          <div key={label}>
            <dt className="text-sm font-medium">{label}</dt>
            <dd className="text-muted-foreground mt-1 text-sm">
              {value ?? PROFILE_MISSING_DETAIL}
            </dd>
          </div>
        ))}
      </dl>

      {notice && <AuthNotice message={notice.message} tone={notice.tone} />}

      <Button
        type="submit"
        className="w-fit"
        disabled={isSaving || fullName.trim() === user.fullName}
      >
        {isSaving ? 'Saving…' : 'Save changes'}
      </Button>
    </form>
  );
}
