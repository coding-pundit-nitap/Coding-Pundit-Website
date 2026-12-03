import { z } from 'zod';

import { currentUserSchema } from '../../users/schemas/user.schema';
import {
  BRANCH_CODES,
  INSTITUTE_EMAIL_DOMAIN,
  MAX_FULL_NAME_LENGTH,
  MAX_PASSWORD_LENGTH,
  MIN_FULL_NAME_LENGTH,
  MIN_PASSWORD_LENGTH,
  ROLL_NUMBER_EXAMPLE,
  ROLL_NUMBER_PATTERN,
  STUDY_YEARS,
} from '../constants/auth.constants';

export const instituteEmailSchema = z
  .email()
  .refine((value) => value.toLowerCase().endsWith(`@${INSTITUTE_EMAIL_DOMAIN}`), {
    message: `Registration is open to @${INSTITUTE_EMAIL_DOMAIN} addresses only`,
  });

export const passwordSchema = z
  .string()
  .min(
    MIN_PASSWORD_LENGTH,
    `Use at least ${MIN_PASSWORD_LENGTH} characters — a short phrase works well`,
  )
  .max(MAX_PASSWORD_LENGTH);

export const registerSchema = z.object({
  email: instituteEmailSchema,
  password: passwordSchema,
  fullName: z.string().min(MIN_FULL_NAME_LENGTH).max(MAX_FULL_NAME_LENGTH),
});

export const branchCodeSchema = z.enum(BRANCH_CODES, 'Select your branch');

export const studyYearSchema = z.enum(STUDY_YEARS, 'Select your year');

export const rollNumberSchema = z
  .string()
  .trim()
  .toUpperCase()
  .regex(ROLL_NUMBER_PATTERN, `Use your institute roll number, e.g. ${ROLL_NUMBER_EXAMPLE}`);

export const studentDetailsSchema = z
  .object({
    rollNumber: rollNumberSchema,
    branch: branchCodeSchema,
    year: studyYearSchema,
  })
  .refine((details) => details.rollNumber.startsWith(details.branch), {
    path: ['rollNumber'],
    message: 'This roll number belongs to a different branch',
  });

export const loginSchema = z.object({
  email: z.email(),
  password: z.string().min(1),
});

export const loginResponseSchema = z.object({ data: currentUserSchema });
