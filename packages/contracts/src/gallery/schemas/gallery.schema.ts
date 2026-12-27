import { z } from 'zod';

import { paginationQuerySchema } from '../../common/schemas/pagination.schema';
import { webUrlSchema } from '../../common/schemas/web-url.schema';
import {
  GALLERY_KINDS,
  MAX_GALLERY_DESCRIPTION_LENGTH,
  MAX_GALLERY_IMAGE_URL_LENGTH,
  MAX_GALLERY_TITLE_LENGTH,
} from '../constants';

export const galleryKindSchema = z.enum(GALLERY_KINDS);

export const galleryPhotoParamsSchema = z.object({ id: z.uuid() });

export const galleryListQuerySchema = paginationQuerySchema.extend({
  eventId: z.uuid().optional(),
  kind: galleryKindSchema.optional(),
});

export const createGalleryPhotoSchema = z.object({
  title: z.string().trim().min(1).max(MAX_GALLERY_TITLE_LENGTH),
  kind: galleryKindSchema,
  takenOn: z.iso.date(),
  imageUrl: webUrlSchema.max(MAX_GALLERY_IMAGE_URL_LENGTH),
  description: z.string().trim().min(1).max(MAX_GALLERY_DESCRIPTION_LENGTH),
  eventId: z.uuid().nullable().optional(),
});

export const updateGalleryPhotoSchema = createGalleryPhotoSchema
  .partial()
  .refine((data) => Object.keys(data).length > 0, {
    message: 'At least one field must be provided',
  });
