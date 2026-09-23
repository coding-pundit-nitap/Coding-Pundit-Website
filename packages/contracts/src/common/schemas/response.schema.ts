import { z } from 'zod';

import { ERROR_CODES } from '../constants/error-code.constants';

import { paginationMetaSchema } from './pagination.schema';

export const errorDetailSchema = z.object({
  field: z.string(),
  message: z.string(),
});

export const apiErrorSchema = z.object({
  error: z.object({
    code: z.enum(ERROR_CODES),
    message: z.string(),
    details: z.array(errorDetailSchema).optional(),
  }),
  requestId: z.string(),
});

export const successResponseSchema = <TSchema extends z.ZodTypeAny>(data: TSchema) =>
  z.object({ data });

export const paginatedResponseSchema = <TSchema extends z.ZodTypeAny>(item: TSchema) =>
  z.object({
    data: z.array(item),
    meta: z.object({ pagination: paginationMetaSchema }),
  });
