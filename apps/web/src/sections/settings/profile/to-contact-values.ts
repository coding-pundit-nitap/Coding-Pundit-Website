import type { ContactDetails, CurrentUser } from '@pundit/contracts';

export function toContactValues(user: CurrentUser): Record<keyof ContactDetails, string> {
  return {
    linkedinUrl: user.linkedinUrl ?? '',
    githubUrl: user.githubUrl ?? '',
    personalEmail: user.personalEmail ?? '',
    phoneNumber: user.phoneNumber ?? '',
  };
}
