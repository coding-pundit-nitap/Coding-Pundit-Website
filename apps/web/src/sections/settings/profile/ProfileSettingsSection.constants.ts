import type { ContactField } from './ProfileSettingsSection.interface';

export const PROFILE_EYEBROW = 'Account';

export const PROFILE_TITLE = 'Profile & Settings';

export const PROFILE_DESCRIPTION = 'Manage your personal information and account details.';

export const PROFILE_LOADING_MESSAGE = 'Loading profile…';

export const PROFILE_LOAD_ERROR = 'Could not load your profile. Please refresh the page.';

export const PROFILE_PHOTO_TYPES = 'image/jpeg,image/png,image/webp';

export const PROFILE_PHOTO_HINT = 'JPG, PNG or WebP · Maximum 5 MB';

export const PROFILE_PHOTO_SUCCESS = 'Profile photo updated successfully.';

export const PROFILE_PHOTO_ERROR = 'Could not upload profile photo.';

export const PROFILE_NAME_MIN_LENGTH = 2;

export const PROFILE_NAME_MAX_LENGTH = 100;

export const PROFILE_NAME_ERROR = `Name must contain at least ${PROFILE_NAME_MIN_LENGTH} characters.`;

export const PROFILE_SAVE_SUCCESS = 'Profile updated successfully.';

export const PROFILE_SAVE_ERROR = 'Could not update your profile. Please try again.';

export const PROFILE_EMAIL_HINT = 'Email address cannot be changed here.';

export const PROFILE_MISSING_DETAIL = 'Not provided';

export const CONTACT_CARD_TITLE = 'Contact details';

export const CONTACT_CARD_DESCRIPTION =
  'Add any you like. Your personal email and phone number are not shown publicly.';

export const CONTACT_CARD_COMING_SOON = 'Coming soon';

export const CONTACT_CARD_ACTION = 'Save contact details';

export const CONTACT_CARD_PENDING = 'Saving…';

export const CONTACT_CARD_SUCCESS = 'Contact details saved.';

export const CONTACT_CARD_ERROR = 'Could not save your contact details. Please try again.';

export const CONTACT_FIELDS: ContactField[] = [
  {
    name: 'linkedinUrl',
    label: 'LinkedIn',
    placeholder: 'linkedin.com/in/your-name',
    inputMode: 'url',
    autoComplete: 'off',
  },
  {
    name: 'githubUrl',
    label: 'GitHub',
    placeholder: 'your-username',
    inputMode: 'url',
    autoComplete: 'off',
  },
  {
    name: 'personalEmail',
    label: 'Personal email',
    placeholder: 'name@gmail.com',
    type: 'email',
    autoComplete: 'email',
  },
  {
    name: 'phoneNumber',
    label: 'Phone number',
    placeholder: '98765 43210',
    type: 'tel',
    autoComplete: 'tel',
  },
];

export const PASSWORD_CARD_TITLE = 'Password';

export const PASSWORD_CARD_DESCRIPTION =
  'We will email you a link to choose a new one. It works for 30 minutes.';

export const PASSWORD_CARD_ACTION = 'Email me a reset link';

export const PASSWORD_CARD_PENDING = 'Sending…';

export const PASSWORD_CARD_SUCCESS = 'Your link is on its way. Check your inbox and spam folder.';

export const PASSWORD_CARD_ERROR = 'Could not send the link. Please try again.';
