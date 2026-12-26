# Playbook: add an API endpoint

Adding `GET /api/v1/announcements` and `POST /api/v1/announcements`.

**Prerequisites:** [architecture/06-backend-architecture.md](../architecture/06-backend-architecture.md)
and [architecture/09-api-conventions.md](../architecture/09-api-conventions.md).

## 1. Define the contract first

Before any handler. Deciding the shape first tends to expose design problems
while they are still cheap.

```ts
// packages/contracts/src/announcements/schemas/announcement.schema.ts
import { z } from 'zod';

import { paginationQuerySchema } from '../../common/schemas/pagination.schema';

export const announcementSchema = z.object({
  id: z.uuid(),
  slug: z.string(),
  title: z.string(),
  body: z.string(),
  publishedAt: z.iso.datetime().nullable(),
});

export const listAnnouncementsQuerySchema = paginationQuerySchema.extend({
  status: z.enum(['draft', 'published']).optional(),
});

export const createAnnouncementSchema = z.object({
  title: z.string().min(MIN_TITLE_LENGTH).max(MAX_TITLE_LENGTH),
  body: z.string().min(1),
});
```

The lengths come from `constants/announcement.constants.ts`, so the CMS form can
enforce the same limits the API does.

Then the types, split by direction:

```ts
// dto/announcement.dto.ts   — data coming IN
export type CreateAnnouncementDto = z.infer<typeof createAnnouncementSchema>;
export type ListAnnouncementsQueryDto = z.infer<typeof listAnnouncementsQuerySchema>;

// types/announcement.types.ts   — data going OUT
export type Announcement = z.infer<typeof announcementSchema>;
```

Re-export each folder from its `index.ts`, the domain from
`src/announcements/index.ts`, and the domain from `src/index.ts`. Add the
subpath to the package's `exports`.

Why here and not in the API: both frontends need the same definitions. One
source, no drift. → [ADR-0004](../decisions/0004-shared-contracts-package.md)

## 2. Add the database model if needed

See [architecture/07-database.md](../architecture/07-database.md). Discuss in an
issue before writing the migration.

## 3. Write the repository

```ts
// apps/api/src/modules/announcements/repositories/announcements.repository.ts
import { prisma } from '@pundit/db';

export async function findManyAnnouncements(params: {
  skip: number;
  take: number;
  status?: string;
}) {
  const where = params.status ? { status: params.status } : {};

  // A count and a page in one round trip.
  const [items, total] = await Promise.all([
    prisma.announcement.findMany({ where, skip: params.skip, take: params.take }),
    prisma.announcement.count({ where }),
  ]);

  return { items, total };
}
```

**Queries only.** No permission checks, no business rules, no HTTP.

## 4. Write the service

```ts
// apps/api/src/modules/announcements/services/announcements.service.ts
import { PERMISSIONS, type CreateAnnouncementDto } from '@pundit/contracts';

import { ForbiddenError } from '@/lib/errors';

import * as repository from '../repositories/announcements.repository';

export async function listAnnouncements(query, actor) {
  // Anonymous callers see published announcements only. This rule lives here,
  // not in the repository, because it is a decision about who may see what.
  const status = actor ? query.status : 'published';

  const { items, total } = await repository.findManyAnnouncements({
    skip: (query.page - 1) * query.limit,
    take: query.limit,
    status,
  });

  return { items: items.map(toPublicAnnouncement), total };
}

export async function createAnnouncement(input: CreateAnnouncementDto, actor) {
  if (!actor.permissions.includes(PERMISSIONS.CONTENT_WRITE)) {
    throw new ForbiddenError();
  }

  return repository.createAnnouncement({ ...input, authorId: actor.id, status: 'DRAFT' });
}
```

**No `fastify` import, no `reply`.** Services throw; the error handler maps.

**Note `toPublicAnnouncement`.** Never return a database row directly —
serialising through a contract shape is what stops an internal field reaching a
browser because someone changed a `select`.

## 5. Write the controller

```ts
// apps/api/src/modules/announcements/controllers/announcements.controller.ts
import { createAnnouncementSchema, listAnnouncementsQuerySchema } from '@pundit/contracts';
import type { FastifyInstance } from 'fastify';

import { HTTP_STATUS, ok, paginated } from '@/lib/http';

import { createAnnouncement, listAnnouncements } from '../services/announcements.service';

export async function announcementsController(app: FastifyInstance): Promise<void> {
  app.get('/', async (request) => {
    const query = listAnnouncementsQuerySchema.parse(request.query);
    const { items, total } = await listAnnouncements(query, request.user);

    return paginated(items, { page: query.page, limit: query.limit, total });
  });

  app.post('/', { preHandler: [app.requireAuth] }, async (request, reply) => {
    const input = createAnnouncementSchema.parse(request.body);
    const announcement = await createAnnouncement(input, request.user);

    return reply.status(201).send(ok(announcement));
  });
}
```

- **`parse`, never `as`.** A cast checks nothing at runtime.
- **Named status codes.** `HTTP_STATUS.CREATED`, not `201` — there are no
  comments to explain a bare number.
- **Authorization declared in `preHandler`**, where a reviewer can see it.
- **`201` for creates**, with the created resource.
- **No Prisma here.** The linter rejects it.

## 6. Register it

```ts
// apps/api/src/routes/v1.routes.ts
await app.register(announcementsController, { prefix: '/announcements' });
```

## 7. Test it

```ts
describe('POST /api/v1/announcements', () => {
  it('rejects an unauthenticated request', async () => {
    const response = await app.inject({
      method: 'POST',
      url: '/api/v1/announcements',
      payload: { title: 'Hello', body: 'World' },
    });

    expect(response.statusCode).toBe(401);
  });

  it('rejects a member without content:write', async () => { ... expect 403 ... });

  it('creates a draft for a member with content:write', async () => { ... expect 201 ... });
});
```

**Every authorization branch needs a test.** A suite that only proves the
allowed case tells you nothing about whether the denial works — and a permission
check that silently passes everyone looks identical to a working one from the
happy path.

## Checklist

- [ ] Schemas in `@pundit/contracts/<domain>/schemas/`, not in the API
- [ ] Input types in `dto/`, output types in `types/`
- [ ] Repository has queries only, in `repositories/`
- [ ] Service has no `fastify` or Prisma import, in `services/`
- [ ] Controller has no Prisma import and no business logic, in `controllers/`
- [ ] Input `parse`d, never cast
- [ ] Response uses `ok()` / `paginated()`
- [ ] `201` for creates
- [ ] Authorization in `preHandler`
- [ ] Lists paginated with a capped limit
- [ ] Sortable/filterable fields allowlisted
- [ ] Never returns a raw database row
- [ ] Tests cover the happy path and every denial
- [ ] Registered in `routes/v1.routes.ts`
- [ ] Added to `PROXY_ENDPOINTS` in `apps/web/src/lib/api-proxy/` if the browser calls it
- [ ] No code comments
