import { siteConfig } from '@/config';

export const SITE_FOOTER_CONTACT_HEADING = 'Contact';

export const SITE_FOOTER_SOCIAL_LINKS = [
  { label: 'WhatsApp group', href: siteConfig.social.whatsapp },
  { label: 'GitHub', href: siteConfig.social.github },
] as const;

export const SITE_FOOTER_AUDIENCE_CLASSES = {
  guest: 'signed-in:hidden',
  member: 'signed-in:list-item hidden',
} as const;

export const SITE_FOOTER_BACK_TO_TOP_LABEL = 'Back to top';
