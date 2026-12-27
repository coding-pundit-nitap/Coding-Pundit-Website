import type {
  CreateGalleryPhotoInput,
  GalleryKind,
  GalleryListQuery,
  UpdateGalleryPhotoInput,
} from '@pundit/contracts';
import { prisma } from '@pundit/db';
import type { PrismaClient } from '@pundit/db';

type GalleryTransaction = Parameters<Parameters<PrismaClient['$transaction']>[0]>[0];

const DATABASE_KINDS = { photo: 'PHOTO', poster: 'POSTER' } as const satisfies Record<
  GalleryKind,
  string
>;

function toGalleryData({ kind, takenOn, ...fields }: UpdateGalleryPhotoInput) {
  return {
    ...fields,
    ...(kind ? { kind: DATABASE_KINDS[kind] } : {}),
    ...(takenOn ? { takenOn: new Date(takenOn) } : {}),
  };
}

export async function findGalleryPhotos({ page, limit, eventId, kind }: GalleryListQuery) {
  const where = {
    ...(eventId ? { eventId } : {}),
    ...(kind ? { kind: DATABASE_KINDS[kind] } : {}),
  };

  const [photos, total] = await prisma.$transaction([
    prisma.galleryPhoto.findMany({
      where,
      skip: (page - 1) * limit,
      take: limit,
      orderBy: [{ takenOn: 'desc' }, { createdAt: 'desc' }, { id: 'desc' }],
    }),
    prisma.galleryPhoto.count({ where }),
  ]);

  return { photos, total };
}

export async function findGalleryPhotoById(id: string) {
  return prisma.galleryPhoto.findUnique({ where: { id } });
}

export async function createGalleryPhotoRecord(
  { kind, takenOn, ...fields }: CreateGalleryPhotoInput,
  createdById: string,
  tx: GalleryTransaction,
) {
  return tx.galleryPhoto.create({
    data: {
      ...fields,
      kind: DATABASE_KINDS[kind],
      takenOn: new Date(takenOn),
      createdById,
    },
  });
}

export async function updateGalleryPhotoRecord(
  id: string,
  input: UpdateGalleryPhotoInput,
  tx: GalleryTransaction,
) {
  return tx.galleryPhoto.update({ where: { id }, data: toGalleryData(input) });
}

export async function deleteGalleryPhotoRecord(id: string, tx: GalleryTransaction) {
  return tx.galleryPhoto.delete({ where: { id } });
}

export async function withGalleryTransaction<T>(
  callback: (tx: GalleryTransaction) => Promise<T>,
): Promise<T> {
  return prisma.$transaction((tx) => callback(tx));
}
