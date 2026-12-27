import type {
  CreateGalleryPhotoInput,
  GalleryListQuery,
  GalleryPhotoDto,
  UpdateGalleryPhotoInput,
} from '@pundit/contracts';
import { GalleryRepository } from '../repositories/gallery.repository';

export class GalleryNotFoundError extends Error {
  constructor(id: string) {
    super(`Gallery photo ${id} not found`);
    this.name = 'GalleryNotFoundError';
  }
}

export class GalleryEventNotFoundError extends Error {
  constructor(eventId: string) {
    super(`Event ${eventId} not found`);
    this.name = 'GalleryEventNotFoundError';
  }
}

type GalleryPhotoRow =
  Awaited<ReturnType<GalleryRepository['findById']>> extends infer T ? NonNullable<T> : never;

function toDto(row: GalleryPhotoRow): GalleryPhotoDto {
  return {
    id: row.id,
    title: row.title,
    kind: row.kind === 'POSTER' ? 'poster' : 'photo',
    takenOn: row.dateTaken.toISOString(),
    imageUrl: row.imageUrl,
    description: row.description ?? '',
    eventId: row.eventId,
    createdAt: row.createdAt.toISOString(),
    updatedAt: row.updatedAt.toISOString(),
  };
}

export class GalleryService {
  constructor(private readonly repo = new GalleryRepository()) {}

  async list(query: GalleryListQuery) {
    const { items, total } = await this.repo.list(query);
    return {
      items: items.map(toDto),
      pagination: {
        page: query.page,
        limit: query.limit,
        total,
        totalPages: Math.max(1, Math.ceil(total / query.limit)),
      },
    };
  }

  async getById(id: string): Promise<GalleryPhotoDto> {
    const photo = await this.repo.findById(id);
    if (!photo) {
      throw new GalleryNotFoundError(id);
    }
    return toDto(photo);
  }

  async create(input: CreateGalleryPhotoInput, createdById: string): Promise<GalleryPhotoDto> {
    if (input.eventId) {
      const exists = await this.repo.eventExists(input.eventId);
      if (!exists) {
        throw new GalleryEventNotFoundError(input.eventId);
      }
    }
    const created = await this.repo.create(input, createdById);
    return toDto(created);
  }

  async update(id: string, input: UpdateGalleryPhotoInput): Promise<GalleryPhotoDto> {
    const existing = await this.repo.findById(id);
    if (!existing) {
      throw new GalleryNotFoundError(id);
    }
    if (input.eventId) {
      const exists = await this.repo.eventExists(input.eventId);
      if (!exists) {
        throw new GalleryEventNotFoundError(input.eventId);
      }
    }
    const updated = await this.repo.update(id, input);
    return toDto(updated);
  }

  async delete(id: string): Promise<void> {
    const existing = await this.repo.findById(id);
    if (!existing) {
      throw new GalleryNotFoundError(id);
    }
    await this.repo.delete(id);
  }
}
