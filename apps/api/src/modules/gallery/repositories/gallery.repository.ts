import { prisma, type Prisma } from '@pundit/db';
import type {
  CreateGalleryPhotoInput,
  GalleryListQuery,
  UpdateGalleryPhotoInput,
} from '@pundit/contracts';

function toPrismaKind(kind: 'photo' | 'poster') {
  return kind === 'poster' ? 'POSTER' : 'PHOTO';
}

export class GalleryRepository {
  async list(query: GalleryListQuery) {
    const where: Prisma.GalleryPhotoWhereInput = {
      ...(query.eventId ? { eventId: query.eventId } : {}),
      ...(query.kind ? { kind: toPrismaKind(query.kind) } : {}),
    };

    const skip = (query.page - 1) * query.limit;

    const [items, total] = await Promise.all([
      prisma.galleryPhoto.findMany({
        where,
        skip,
        take: query.limit,
        orderBy: [{ dateTaken: 'desc' }, { id: 'desc' }],
      }),
      prisma.galleryPhoto.count({ where }),
    ]);

    return { items, total };
  }

  async findById(id: string) {
    return prisma.galleryPhoto.findUnique({
      where: { id },
    });
  }

  async eventExists(eventId: string) {
    const event = await prisma.event.findUnique({
      where: { id: eventId },
      select: { id: true },
    });
    return event !== null;
  }

  async create(input: CreateGalleryPhotoInput, createdById: string) {
    return prisma.galleryPhoto.create({
      data: {
        title: input.title,
        kind: toPrismaKind(input.kind),
        dateTaken: new Date(input.dateTaken),
        imageUrl: input.imageUrl,
        description: input.description,
        eventId: input.eventId ?? null,
        createdById,
      },
    });
  }

  async update(id: string, input: UpdateGalleryPhotoInput) {
    const data: Prisma.GalleryPhotoUpdateInput = {
      ...(input.title !== undefined ? { title: input.title } : {}),
      ...(input.kind !== undefined ? { kind: toPrismaKind(input.kind) } : {}),
      ...(input.dateTaken !== undefined ? { dateTaken: new Date(input.dateTaken) } : {}),
      ...(input.imageUrl !== undefined ? { imageUrl: input.imageUrl } : {}),
      ...(input.description !== undefined ? { description: input.description } : {}),
      ...(input.eventId !== undefined
        ? {
            event:
              input.eventId === null ? { disconnect: true } : { connect: { id: input.eventId } },
          }
        : {}),
    };

    return prisma.galleryPhoto.update({
      where: { id },
      data,
    });
  }

  async delete(id: string) {
    return prisma.galleryPhoto.delete({
      where: { id },
    });
  }
}
