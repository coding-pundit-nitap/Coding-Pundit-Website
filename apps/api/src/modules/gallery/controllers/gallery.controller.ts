import type { FastifyInstance, FastifyPluginAsync } from 'fastify';
import {
  createGalleryPhotoSchema,
  galleryListQuerySchema,
  galleryPhotoParamsSchema,
  updateGalleryPhotoSchema,
} from '@pundit/contracts';
import {
  GalleryEventNotFoundError,
  GalleryNotFoundError,
  GalleryService,
} from '../services/gallery.service';

export const galleryController: FastifyPluginAsync = async (app: FastifyInstance) => {
  const service = new GalleryService();

  app.get('/gallery', async (request, reply) => {
    const query = galleryListQuerySchema.parse(request.query);
    const result = await service.list(query);
    return reply.status(200).send(result);
  });

  app.get('/gallery/:id', async (request, reply) => {
    const { id } = galleryPhotoParamsSchema.parse(request.params);
    try {
      const photo = await service.getById(id);
      return reply.status(200).send({ data: photo });
    } catch (error) {
      if (error instanceof GalleryNotFoundError) {
        return reply.status(404).send({ message: error.message });
      }
      throw error;
    }
  });

  app.post('/gallery', async (request, reply) => {
    const input = createGalleryPhotoSchema.parse(request.body);
    const actorId = (request as { user?: { id?: string } }).user?.id ?? '';
    try {
      const photo = await service.create(input, actorId);
      return reply.status(201).send({ data: photo });
    } catch (error) {
      if (error instanceof GalleryEventNotFoundError) {
        return reply.status(400).send({ message: error.message });
      }
      throw error;
    }
  });

  app.patch('/gallery/:id', async (request, reply) => {
    const { id } = galleryPhotoParamsSchema.parse(request.params);
    const input = updateGalleryPhotoSchema.parse(request.body);
    try {
      const photo = await service.update(id, input);
      return reply.status(200).send({ data: photo });
    } catch (error) {
      if (error instanceof GalleryNotFoundError) {
        return reply.status(404).send({ message: error.message });
      }
      if (error instanceof GalleryEventNotFoundError) {
        return reply.status(400).send({ message: error.message });
      }
      throw error;
    }
  });

  app.delete('/gallery/:id', async (request, reply) => {
    const { id } = galleryPhotoParamsSchema.parse(request.params);
    try {
      await service.delete(id);
      return reply.status(204).send();
    } catch (error) {
      if (error instanceof GalleryNotFoundError) {
        return reply.status(404).send({ message: error.message });
      }
      throw error;
    }
  });
};
