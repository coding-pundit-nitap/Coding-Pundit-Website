import { z } from 'zod';

import { webUrlSchema } from '../../common/schemas/web-url.schema';
import { INSTITUTE_EMAIL_DOMAIN } from '../../auth/constants/auth.constants';

const siteLinkSchema = z
  .union([webUrlSchema, z.string().regex(/^\/(?!\/)[^\\\s]+$/)])
  .transform((value) => value.trim());

export const projectCountSettingSchema = z.number().int().nonnegative();
export const filmSettingSchema = z.object({
  title: z.string().trim().min(1).max(160),
  duration: z.string().trim().min(1).max(20),
  videoUrl: siteLinkSchema,
  loopUrl: siteLinkSchema,
  posterUrl: siteLinkSchema,
  posterAlt: z.string().trim().min(1).max(300),
  credits: z.array(z.object({ label: z.string().trim().min(1).max(200), url: siteLinkSchema })),
});
export const socialLinksSettingSchema = z.object({
  github: siteLinkSchema.nullable(),
  discord: siteLinkSchema.nullable(),
  whatsapp: siteLinkSchema.nullable(),
});
export const contactEmailSettingSchema = z
  .email()
  .refine((email) => email.toLowerCase().endsWith(`@${INSTITUTE_EMAIL_DOMAIN}`));
export const contributorOfMonthSettingSchema = z
  .object({
    fullName: z.string().trim().min(1).max(120),
    title: z.string().trim().min(1).max(120),
    avatarUrl: siteLinkSchema.nullable(),
  })
  .nullable();

export const siteSettingSchemas = {
  projects: projectCountSettingSchema,
  film: filmSettingSchema,
  social: socialLinksSettingSchema,
  contactEmail: contactEmailSettingSchema,
  contributorOfMonth: contributorOfMonthSettingSchema,
} as const;

export const siteSettingKeySchema = z.enum([
  'projects',
  'film',
  'social',
  'contactEmail',
  'contributorOfMonth',
]);
export const siteSettingParamsSchema = z.object({ key: siteSettingKeySchema });
export const siteSettingUpdateSchema = z
  .object({ value: z.unknown() })
  .refine(({ value }) => value !== undefined);
export const siteSettingsSchema = z.object({
  projects: projectCountSettingSchema,
  film: filmSettingSchema,
  social: socialLinksSettingSchema,
  contactEmail: contactEmailSettingSchema,
  contributorOfMonth: contributorOfMonthSettingSchema,
});
export const siteStatsSchema = z.object({
  members: z.number().int().nonnegative(),
  problemsSolved: z.number().int().nonnegative(),
  events: z.number().int().nonnegative(),
  projects: projectCountSettingSchema,
});
