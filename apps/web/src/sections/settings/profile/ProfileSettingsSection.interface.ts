import type { InputHTMLAttributes } from 'react';

import type { ContactDetails, CurrentUser } from '@pundit/contracts';

export interface ProfileFormProps {
  user: CurrentUser;
  onUpdate: (user: CurrentUser) => void;
}

export interface ContactField extends Pick<
  InputHTMLAttributes<HTMLInputElement>,
  'autoComplete' | 'inputMode' | 'placeholder' | 'type'
> {
  name: keyof ContactDetails;
  label: string;
}

export interface PasswordCardProps {
  email: string;
}

export interface ProfileNotice {
  message: string;
  tone: 'info' | 'error';
}
