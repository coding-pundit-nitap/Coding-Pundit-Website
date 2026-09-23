# `modules/` — backend domain modules

One folder per domain. Everything about that domain lives in it, and each layer
gets its own folder so a file's layer is visible in its path.

```
modules/events/
  controllers/
    events.controller.ts    HTTP surface: method, path, schema, call the service
    index.ts
  services/
    events.service.ts       business rules and permission checks
    index.ts
  repositories/
    events.repository.ts    Prisma queries, and nothing else
    index.ts
  interfaces/
    event.interface.ts      internal shapes
    index.ts
  index.ts                  the module's public surface
```

Request and response schemas are **not** here — they live in
`@pundit/contracts`, because both frontends need the same definitions.

## The layers, and why each rule exists

| Layer            | May do                                        | May not                              |
| ---------------- | --------------------------------------------- | ------------------------------------ |
| **controllers**  | parse/validate input, call one service        | touch Prisma, contain business rules |
| **services**     | enforce rules, check permissions, orchestrate | import `fastify` or `@pundit/db`     |
| **repositories** | run Prisma queries                            | enforce rules, know about HTTP       |

ESLint enforces the two "may not" rows, matching on the folder name.

- **A controller that queries the database** is how a 600-line controller
  begins. The same query then gets re-written slightly differently in the next
  one, and "how do we load a published event?" has four answers.
- **A service that imports `fastify`** can only run inside a web request. Our
  seed script, our tests, and any future scheduled job all need these rules.
- **A repository that enforces rules** hides business logic where nobody thinks
  to look when the rule changes.

## Errors

Services `throw` the classes from `lib/errors/`. They never build an HTTP
response. `plugins/error-handler.plugin.ts` does that once, for everything.

## Adding a module

```bash
mkdir -p src/modules/<domain>/{controllers,services,repositories,interfaces}
```

1. Put request/response schemas in `@pundit/contracts` first.
2. Write `repositories/`, then `services/`, then `controllers/` — each layer
   against something that already exists.
3. Register the controller in `src/routes/v1.routes.ts`.
4. Write integration tests covering the happy path **and every authorization
   branch**. See [docs/conventions/06-testing.md](../../../../docs/conventions/06-testing.md).
