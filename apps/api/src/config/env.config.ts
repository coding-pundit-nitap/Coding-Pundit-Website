import { z } from 'zod';

import { envSchema } from './env.schema';

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  throw new Error(
    `Invalid environment configuration:\n${z.prettifyError(parsed.error)}\n\n` +
      'Copy .env.example to .env and fill in the missing values.',
  );
}

export const env = parsed.data;
