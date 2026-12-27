import type { z } from 'zod';

import type {
  createGalleryPhotoSchema,
  galleryKindSchema,
  galleryListQuerySchema,
  galleryPhotoSchema,
  updateGalleryPhotoSchema,
} from '../schemas';

export type GalleryKind = z.infer<typeof galleryKindSchema>;
export type GalleryPhoto = z.infer<typeof galleryPhotoSchema>;
export type GalleryListQuery = z.infer<typeof galleryListQuerySchema>;
export type CreateGalleryPhotoInput = z.infer<typeof createGalleryPhotoSchema>;
export type UpdateGalleryPhotoInput = z.infer<typeof updateGalleryPhotoSchema>;
