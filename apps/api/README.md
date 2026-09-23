# @pundit/api — REST API

Fastify + TypeScript + Prisma + PostgreSQL. The only service that talks to the
database.

## Run it

```bash
cp .env.example .env
pnpm --filter @pundit/api dev      # http://localhost:4000
curl http://localhost:4000/api/v1/health
```

## Layout

```
src/
  server.ts         process entry: listen, graceful shutdown
  app.ts            builds the Fastify instance (no listening — this is what tests use)
  config/           env schema, parsed config, derived types
  lib/errors/       AppError and its subclasses
  lib/http/         status codes, response helpers
  plugins/          cross-cutting: error handler, auth, request context
  modules/          one folder per domain  <- most of your work happens here
  routes/           mounts modules under /api/v1
tests/            integration tests via app.inject()
```

Two TypeScript configs: `tsconfig.json` covers everything the editor, linter,
and `pnpm typecheck` should see (including tests); `tsconfig.build.json`
narrows that to `src/` so tests never reach the deployed bundle.

`src/modules/README.md` explains the module layers and why each boundary exists.
Start there before adding an endpoint.

## Conventions you need before writing an endpoint

- **API shape**: `docs/architecture/09-api-conventions.md` — URLs, verbs, status
  codes, pagination, the response envelope.
- **Contracts**: request/response schemas live in `@pundit/contracts`, never in
  this app. The frontends need the same definitions.
- **Auth**: `docs/architecture/08-auth-and-authorization.md`.
- **Testing**: `docs/conventions/06-testing.md`. Every endpoint that checks a
  permission needs a test for the denied case, not just the allowed one.
