import { z } from 'zod';

export const galleryKindSchema = z.enum(['photo', 'poster']);

export const galleryPhotoParamsSchema = z.object({
  id: z.string().uuid(),
});

export const galleryListQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
  eventId: z.string().uuid().optional(),
  kind: galleryKindSchema.optional(),
});

export const createGalleryPhotoSchema = z.object({
  title: z.string().trim().min(1).max(200),
  kind: galleryKindSchema,
  dateTaken: z.string().datetime(),
  imageUrl: z.string().trim().url().max(2048),
  description: z.string().trim().min(1).max(500),
  eventId: z.string().uuid().nullable().optional(),
});

export const updateGalleryPhotoSchema = createGalleryPhotoSchema.partial();
