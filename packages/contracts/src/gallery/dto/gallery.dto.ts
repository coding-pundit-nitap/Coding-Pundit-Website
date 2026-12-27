import type { z } from 'zod';

import type {
  createGalleryPhotoSchema,
  galleryKindSchema,
  galleryListQuerySchema,
  galleryPhotoParamsSchema,
  updateGalleryPhotoSchema,
} from '../schemas/gallery.schema';

export type GalleryKind = z.infer<typeof galleryKindSchema>;
export type GalleryPhotoParams = z.infer<typeof galleryPhotoParamsSchema>;
export type GalleryListQuery = z.infer<typeof galleryListQuerySchema>;
export type CreateGalleryPhotoInput = z.infer<typeof createGalleryPhotoSchema>;
export type UpdateGalleryPhotoInput = z.infer<typeof updateGalleryPhotoSchema>;

export interface GalleryPhotoDto {
  id: string;
  title: string;
  kind: GalleryKind;
  takenOn: string;
  imageUrl: string;
  description: string;
  eventId: string | null;
  createdAt: string;
  updatedAt: string;
}
