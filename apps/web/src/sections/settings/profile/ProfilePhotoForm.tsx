'use client';

import Image from 'next/image';
import { useState } from 'react';

import { Button, Label } from '@pundit/ui';

import { AuthNotice, uploadProfileAvatar } from '@/features/auth';

import {
  PROFILE_PHOTO_ERROR,
  PROFILE_PHOTO_HINT,
  PROFILE_PHOTO_SUCCESS,
  PROFILE_PHOTO_TYPES,
} from './ProfileSettingsSection.constants';
import type { ProfileFormProps, ProfileNotice } from './ProfileSettingsSection.interface';

export function ProfilePhotoForm({ user, onUpdate }: ProfileFormProps) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [notice, setNotice] = useState<ProfileNotice | null>(null);

  const role = user.isSuperAdmin
    ? 'Super Admin'
    : user.roles.map(({ name }) => name).join(', ') || 'Student';

  const initials = user.fullName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('');

  async function handleUpload() {
    if (!selectedFile) return;

    setNotice(null);
    setIsUploading(true);

    try {
      onUpdate(await uploadProfileAvatar(selectedFile));
      setSelectedFile(null);
      setNotice({ message: PROFILE_PHOTO_SUCCESS, tone: 'info' });
    } catch (error) {
      setNotice({
        message: error instanceof Error ? error.message : PROFILE_PHOTO_ERROR,
        tone: 'error',
      });
    } finally {
      setIsUploading(false);
    }
  }

  return (
    <div className="border-border flex flex-col gap-6 border-b pb-6">
      <div className="flex items-center gap-4">
        <div className="bg-primary text-primary-foreground flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-full text-xl font-semibold">
          {user.avatarUrl ? (
            <Image
              src={user.avatarUrl}
              alt=""
              width={64}
              height={64}
              unoptimized
              className="size-16 object-cover"
            />
          ) : (
            initials
          )}
        </div>
        <div className="min-w-0">
          <h2 className="truncate font-semibold">{user.fullName}</h2>
          <p className="text-muted-foreground truncate text-sm">{user.email}</p>
          <p className="text-primary mt-1 text-xs font-medium">{role}</p>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="avatarFile">Profile photo</Label>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <input
            key={user.avatarUrl}
            id="avatarFile"
            type="file"
            accept={PROFILE_PHOTO_TYPES}
            onChange={(event) => setSelectedFile(event.target.files?.[0] ?? null)}
            className="file:bg-muted block w-full text-sm file:mr-4 file:cursor-pointer file:rounded-full file:border-0 file:px-4 file:py-2 file:text-sm"
          />
          <Button onClick={handleUpload} disabled={!selectedFile || isUploading}>
            {isUploading ? 'Uploading…' : 'Upload photo'}
          </Button>
        </div>
        <p className="text-muted-foreground text-xs">{PROFILE_PHOTO_HINT}</p>
        {notice && <AuthNotice message={notice.message} tone={notice.tone} />}
      </div>
    </div>
  );
}
