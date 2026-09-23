# @pundit/contracts

**The single source of truth for what the API accepts and returns.**

Every request body, query string, and response shape is described once here as a
[Zod](https://zod.dev) schema. TypeScript types are _derived_ from those schemas,
never written twice.

## Layout

One folder per domain; inside it, one folder per kind of thing.

```
src/auth/
  constants/auth.constants.ts    email domain, length limits
  schemas/auth.schema.ts         the Zod schemas
  dto/auth.dto.ts                input types inferred from those schemas
  index.ts

src/roles/
  constants/permission.constants.ts
  schemas/role.schema.ts
  dto/role.dto.ts
  types/role.types.ts            Permission, Role
  index.ts
```

| Folder       | Holds                                                  |
| ------------ | ------------------------------------------------------ |
| `constants/` | fixed values the schemas are built from                |
| `schemas/`   | Zod schemas — runtime validation                       |
| `dto/`       | types for data coming **in** (request bodies, queries) |
| `types/`     | types for data going **out**, plus unions and aliases  |

The split matters because a DTO and a response type are different things even
when they look alike: `CreateRoleDto` has no `id`, and `Role` does.

## Why this package exists

Without it, the same shape gets written three times — once in the Fastify route,
once in the website, once in the CMS — and the three copies drift. When they
drift, the frontend compiles happily and breaks at runtime.

Here, one change ripples:

- `apps/api` uses the schema to **validate** incoming requests at the edge.
- `apps/web` and `apps/cms` use the inferred **types** to consume responses.
- Changing a field breaks `pnpm typecheck` on every consumer, in CI, before merge.

That last line is the whole point. A breaking API change should be impossible to
merge without noticing.

## Rules

1. **Schemas only.** No React, no Fastify, no Prisma, no HTTP calls. The only
   runtime dependency is `zod`.
2. **Never import Prisma types.** Database rows and API responses are different
   things: a `User` row has `passwordHash`, a `User` response must not. Keeping
   them separate is what stops secrets leaking into JSON.
3. **Derive types, don't declare them.** `export type Foo = z.infer<typeof fooSchema>`.
4. **Constants feed schemas, not the other way round.** A limit used in a schema
   lives in `constants/` so the API and the UI can both read it.
5. **Additive changes are cheap, renames are not.** Renaming a field is a
   breaking change for two apps — say so in your PR description.

## Adding a contract

1. `mkdir -p src/<domain>/{constants,schemas,dto,types}` — only the folders you
   need.
2. Put fixed values in `constants/`, schemas in `schemas/`, inferred input types
   in `dto/`, output and derived types in `types/`.
3. Re-export each folder from its `index.ts`, the domain from
   `src/<domain>/index.ts`, and the domain from `src/index.ts`.
4. Add a subpath to `exports` in `package.json` if it is a new domain.
5. Test the schema. Contracts are the rule, so a schema that accepts something
   it should reject is a bug, not a typo.
