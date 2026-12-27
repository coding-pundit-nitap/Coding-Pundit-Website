import type { FastifyInstance } from 'fastify';

import {
  createGalleryPhotoSchema,
  galleryListQuerySchema,
  galleryPhotoParamsSchema,
  PERMISSIONS,
  updateGalleryPhotoSchema,
} from '@pundit/contracts';

import { requirePermission } from '@/lib/auth/authorization';
import { ok, paginated } from '@/lib/http';

import {
  createGalleryPhoto,
  deleteGalleryPhoto,
  getGalleryPhoto,
  listGalleryPhotos,
  updateGalleryPhoto,
} from '../services/gallery.service';

export async function galleryController(app: FastifyInstance): Promise<void> {
  app.get('/gallery', async (request) => {
    const query = galleryListQuerySchema.parse(request.query);
    const { data, total } = await listGalleryPhotos(query);

    return paginated(data, { page: query.page, limit: query.limit, total });
  });

  app.get('/gallery/:id', async (request) => {
    const { id } = galleryPhotoParamsSchema.parse(request.params);

    return ok(await getGalleryPhoto(id));
  });

  app.post('/gallery', async (request) => {
    const actor = await requirePermission(request, PERMISSIONS.MEDIA_UPLOAD);
    const input = createGalleryPhotoSchema.parse(request.body);

    return ok(await createGalleryPhoto(input, actor.id));
  });

  app.patch('/gallery/:id', async (request) => {
    const actor = await requirePermission(request, PERMISSIONS.MEDIA_UPLOAD);
    const { id } = galleryPhotoParamsSchema.parse(request.params);
    const input = updateGalleryPhotoSchema.parse(request.body);

    return ok(await updateGalleryPhoto(id, input, actor.id));
  });

  app.delete('/gallery/:id', async (request) => {
    const actor = await requirePermission(request, PERMISSIONS.MEDIA_DELETE);
    const { id } = galleryPhotoParamsSchema.parse(request.params);

    return ok(await deleteGalleryPhoto(id, actor.id));
  });
}
