import { z } from 'zod';

import {
  GITHUB_PROFILE_BASE_URL,
  GITHUB_PROFILE_MESSAGE,
  GITHUB_PROFILE_PATTERN,
  INDIA_COUNTRY_CODE,
  INDIAN_MOBILE_PREFIX_PATTERN,
  LINKEDIN_PROFILE_BASE_URL,
  LINKEDIN_PROFILE_MESSAGE,
  LINKEDIN_PROFILE_PATTERN,
  MAX_EMAIL_LENGTH,
  PERSONAL_EMAIL_MESSAGE,
  PHONE_NUMBER_MESSAGE,
  PHONE_NUMBER_PATTERN,
} from '../constants/contact-details.constants';

function toInternationalPhoneNumber(value: string): string {
  return value
    .replace(/[^\p{L}\d+]/gu, '')
    .replace(/^00/, '+')
    .replace(INDIAN_MOBILE_PREFIX_PATTERN, INDIA_COUNTRY_CODE);
}

export const linkedinUrlSchema = z
  .string()
  .trim()
  .regex(LINKEDIN_PROFILE_PATTERN, LINKEDIN_PROFILE_MESSAGE)
  .transform((link) => link.replace(LINKEDIN_PROFILE_PATTERN, `${LINKEDIN_PROFILE_BASE_URL}$1`));

export const githubUrlSchema = z
  .string()
  .trim()
  .regex(GITHUB_PROFILE_PATTERN, GITHUB_PROFILE_MESSAGE)
  .transform((link) => link.replace(GITHUB_PROFILE_PATTERN, `${GITHUB_PROFILE_BASE_URL}$1`));

export const personalEmailSchema = z
  .string()
  .trim()
  .toLowerCase()
  .pipe(z.email(PERSONAL_EMAIL_MESSAGE).max(MAX_EMAIL_LENGTH, PERSONAL_EMAIL_MESSAGE));

export const phoneNumberSchema = z
  .string()
  .transform(toInternationalPhoneNumber)
  .pipe(z.string().regex(PHONE_NUMBER_PATTERN, PHONE_NUMBER_MESSAGE));

export const contactDetailsSchema = z.object({
  linkedinUrl: linkedinUrlSchema.nullable(),
  githubUrl: githubUrlSchema.nullable(),
  personalEmail: personalEmailSchema.nullable(),
  phoneNumber: phoneNumberSchema.nullable(),
});
