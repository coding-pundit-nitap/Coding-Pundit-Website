import type { Metadata } from 'next';

import { ProfileSettingsSection } from '@/sections/settings/profile';

export const metadata: Metadata = {
  title: 'My profile',
};

export default function ProfileSettingsPage() {
  return <ProfileSettingsSection />;
}
