import type {
  CreateGalleryPhotoInput,
  GalleryListQuery,
  GalleryPhoto,
  UpdateGalleryPhotoInput,
} from '@pundit/contracts';

import { DATABASE_ERROR_CODES, hasErrorCode, NotFoundError } from '@/lib/errors';
import { createAuditLog } from '@/modules/audit/services/audit.service';

import {
  createGalleryPhotoRecord,
  deleteGalleryPhotoRecord,
  findGalleryPhotoById,
  findGalleryPhotos,
  updateGalleryPhotoRecord,
  withGalleryTransaction,
} from '../repositories/gallery.repository';

type GalleryPhotoRecord = NonNullable<Awaited<ReturnType<typeof findGalleryPhotoById>>>;

function toGalleryPhoto(photo: GalleryPhotoRecord): GalleryPhoto {
  return {
    id: photo.id,
    title: photo.title,
    kind: photo.kind === 'POSTER' ? 'poster' : 'photo',
    takenOn: photo.takenOn.toISOString().slice(0, 10),
    imageUrl: photo.imageUrl,
    description: photo.description,
    eventId: photo.eventId,
  };
}

function throwMissingRecord(error: unknown): never {
  if (hasErrorCode(error, DATABASE_ERROR_CODES.RECORD_NOT_FOUND)) {
    throw new NotFoundError('Gallery photo');
  }

  if (hasErrorCode(error, DATABASE_ERROR_CODES.FOREIGN_KEY_VIOLATION)) {
    throw new NotFoundError('Event');
  }

  throw error;
}

export async function listGalleryPhotos(query: GalleryListQuery) {
  const { photos, total } = await findGalleryPhotos(query);

  return { data: photos.map(toGalleryPhoto), total };
}

export async function getGalleryPhoto(id: string) {
  const photo = await findGalleryPhotoById(id);

  if (!photo) {
    throw new NotFoundError('Gallery photo');
  }

  return toGalleryPhoto(photo);
}

export async function createGalleryPhoto(input: CreateGalleryPhotoInput, actorId: string) {
  return withGalleryTransaction(async (tx) => {
    const photo = await createGalleryPhotoRecord(input, actorId, tx).catch(throwMissingRecord);

    await createAuditLog(
      {
        actorId,
        action: 'GALLERY_PHOTO_CREATED',
        targetType: 'GALLERY_PHOTO',
        targetId: photo.id,
      },
      tx,
    );

    return toGalleryPhoto(photo);
  });
}

export async function updateGalleryPhoto(
  id: string,
  input: UpdateGalleryPhotoInput,
  actorId: string,
) {
  return withGalleryTransaction(async (tx) => {
    const photo = await updateGalleryPhotoRecord(id, input, tx).catch(throwMissingRecord);

    await createAuditLog(
      {
        actorId,
        action: 'GALLERY_PHOTO_UPDATED',
        targetType: 'GALLERY_PHOTO',
        targetId: id,
      },
      tx,
    );

    return toGalleryPhoto(photo);
  });
}

export async function deleteGalleryPhoto(id: string, actorId: string) {
  return withGalleryTransaction(async (tx) => {
    const photo = await deleteGalleryPhotoRecord(id, tx).catch(throwMissingRecord);

    await createAuditLog(
      {
        actorId,
        action: 'GALLERY_PHOTO_DELETED',
        targetType: 'GALLERY_PHOTO',
        targetId: id,
        metadata: { title: photo.title },
      },
      tx,
    );

    return { id };
  });
}
