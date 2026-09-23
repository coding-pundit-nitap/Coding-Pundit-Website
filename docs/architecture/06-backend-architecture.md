# Backend architecture

**Status: foundation built, domain modules are Phase 2.**

Fastify + TypeScript + Prisma + PostgreSQL. The only service that touches the
database.

## Layout

```
apps/api/src/
  server.ts         listen, graceful shutdown — the only file that opens a port
  app.ts            builds the Fastify instance (tests use this)
  config/
    env.schema.ts   the shape of a valid environment
    env.config.ts   parses it once, at boot
    env.types.ts
  lib/
    errors/         AppError and its subclasses
    http/           status codes, response helpers
  plugins/          cross-cutting: error handler, auth, request context
  modules/          one folder per domain — most work happens here
  routes/
    v1.routes.ts    mounts modules under /api/v1
```

## Why `app.ts` and `server.ts` are separate

`buildApp()` constructs everything and returns the instance. `server.ts` calls
it and listens.

That split is what makes our API tests fast and reliable: a test calls
`buildApp()` then `app.inject()`, exercising real routing, real validation, and
the real error handler — in-process, no port, no race, no cleanup. Tests that
start a real server need free ports and teardown, and they fail intermittently
in CI for reasons nobody enjoys chasing.

## Module anatomy

```
modules/events/
  events.routes.ts      HTTP: method, path, schema, call the service
  events.service.ts     business rules and permission checks
  events.repository.ts  Prisma queries, nothing else
  events.types.ts       internal types
  index.ts              exports the Fastify plugin
```

### The layers

| Layer          | May do                                                     | May not                           |
| -------------- | ---------------------------------------------------------- | --------------------------------- |
| **routes**     | validate input, call one service, return its result        | touch Prisma, hold business rules |
| **service**    | enforce rules, check permissions, orchestrate repositories | import `fastify` or `@pundit/db`  |
| **repository** | run Prisma queries                                         | enforce rules, know about HTTP    |

ESLint enforces the "may not" column.

### Why each boundary

**Routes must not query the database.** A handler that does one query soon does
three, then adds a condition, and it is a 600-line controller. Worse, the next
route writes its own slightly different version of the same query, and "how do
we load a published event?" gains a second answer.

**Services must not import Fastify.** These rules will be called from seed
scripts, scheduled jobs, and tests. A service that takes `request` and calls
`reply.send()` can only ever run inside an HTTP request, and it cannot be
unit-tested without faking a whole web framework.

**Repositories must not hold rules.** A `WHERE status = 'PUBLISHED'` buried in a
query is a business rule hiding where nobody looks for it when it changes.

### A controller, in full

```ts
export async function eventController(app: FastifyInstance) {
  app.get('/', async (request) => {
    const query = listEventsQuerySchema.parse(request.query);
    const { items, total } = await listEvents(query);
    return paginated(items, { ...query, total });
  });

  app.post(
    '/',
    { preHandler: [app.requireAuth, app.requirePermission(PERMISSIONS.CONTENT_WRITE)] },
    async (request, reply) => {
      const input = createEventSchema.parse(request.body);
      const event = await createEvent(input, request.user);
      return reply.status(201).send(ok(event));
    },
  );
}
```

Authorization is declared in `preHandler`, where a reviewer can see it without
reading the body. A permission check buried three levels into a function is a
check nobody verifies.

## Errors

Services `throw`; they never build responses.

```ts
if (!event) throw new NotFoundError('Event');
if (!can(user, PERMISSIONS.CONTENT_PUBLISH)) throw new ForbiddenError();
```

`plugins/error-handler.plugin.ts` maps every error to the response envelope, once.

Unexpected errors are logged in full and returned as a generic message plus a
request id. Stack traces and SQL tell an attacker how the system is built; the
request id lets us find the real error in the logs without telling them anything.

## Validation

Every request is validated at the edge with a Zod schema from
`@pundit/contracts`. Two reasons it lives there rather than here:

1. Both frontends need the same definition — one source, no drift.
2. Validated input is _typed_ input. After `parse()`, TypeScript knows the shape,
   so the service is not defensively checking fields that were already checked.

Never trust `request.body` without parsing it. `as CreateEventInput` is a lie
told to the compiler; it does not check anything at runtime.

## Plugins

Cross-cutting concerns. Planned for Phase 2:

- **`auth.ts`** — reads the session cookie, loads the user, sets `request.user`,
  and decorates the app with `requireAuth`, `requirePermission(...)`,
  `requireSuperAdmin`.
- **`request-context.ts`** — carries the request id and actor into the audit log.

If it is specific to one domain, it is not a plugin. A plugin runs for requests
that have nothing to do with it.

## Versioning

Everything is under `/api/v1`. When a breaking change is unavoidable we add
`routes/v2.routes.ts` and run both while the frontends migrate.

Without versioning, a breaking API change means deploying three apps in exact
lockstep. With a volunteer team across a semester, that is not a plan.
→ [ADR-0007](../decisions/0007-api-versioning.md)

## Adding a module

1. `mkdir -p apps/api/src/modules/<domain>/{controllers,services,repositories,interfaces}`
2. Write the schemas in `packages/contracts/src/<domain>/` first — the shape is
   the contract, and deciding it first tends to expose design problems early.
3. Write `repositories/`, then `services/`, then `controllers/` — in that
   order, so each layer is written against something that already exists.
4. Register it in `src/routes/v1.routes.ts`.
5. Write integration tests: the happy path **and every authorization branch**.

→ [playbooks/add-an-api-endpoint.md](../playbooks/add-an-api-endpoint.md)
