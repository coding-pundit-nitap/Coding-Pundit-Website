import { z } from 'zod';

import { paginatedResponseSchema } from '../../common/schemas/response.schema';

import { galleryKindSchema } from './gallery.schema';

export const galleryPhotoSchema = z.object({
  id: z.uuid(),
  title: z.string(),
  kind: galleryKindSchema,
  takenOn: z.iso.date(),
  imageUrl: z.string(),
  description: z.string(),
  eventId: z.uuid().nullable(),
});

export const galleryListResponseSchema = paginatedResponseSchema(galleryPhotoSchema);
