# @pundit/db

PostgreSQL schema, migrations, and the shared Prisma client.

**Only `apps/api` may import this package.** The frontend ESLint config rejects
`@pundit/db` imports, so the rule is enforced rather than remembered.

## Two files, two jobs

| File                   | Holds                                                           |
| ---------------------- | --------------------------------------------------------------- |
| `prisma/schema.prisma` | The **shape** of the database: models, fields, indexes          |
| `prisma.config.ts`     | Which **database** the CLI points at, and where migrations live |

Prisma 7 moved the connection URL out of the schema. That split is useful: the
schema is identical in every environment, and only the config differs between a
developer's machine and a deployment.

The client connects through the `@prisma/adapter-pg` driver adapter, configured
in `src/index.ts`.

### `pnpm db:generate` needs `DATABASE_URL` even though it never connects

`prisma.config.ts` reads `DATABASE_URL` through `env()` to build the config
object. That happens whether or not the command actually touches the database —
`generate` only reads `schema.prisma` and writes the typed client, but the
config still has to load first, and loading it means the variable must resolve.

Locally this is invisible: `packages/db/.env` provides it. In CI there is no
`.env` file, so `.github/workflows/ci.yml` sets `DATABASE_URL` directly on the
`db:generate` step — a placeholder connection string, not a real credential,
matching the local default in `.env.example`. If that step ever starts failing
with `Cannot resolve environment variable: DATABASE_URL`, that env var on the
step is what to check first.

## Commands

Run from the repo root:

| Command            | What it does                                         |
| ------------------ | ---------------------------------------------------- |
| `pnpm db:generate` | Regenerate the typed client after editing the schema |
| `pnpm db:migrate`  | Create + apply a migration in development            |
| `pnpm db:studio`   | Browse the database in a GUI                         |

## How database changes are made

A migration is the hardest kind of change to undo, so it gets extra process:

1. **Discuss before you write.** Open an issue describing the tables/columns and
   why. Schema changes affect the API, both frontends, and existing rows.
2. Edit `prisma/schema.prisma`.
3. `pnpm db:migrate --name describe_the_change` — this generates SQL under
   `prisma/migrations/`. **Commit that SQL.** It is the actual change; the
   schema file is only the description of it.
4. Read the generated SQL before committing. If it contains `DROP COLUMN` or
   `DROP TABLE`, say so explicitly in your PR — that is data loss in production.
5. Update the matching schemas in `@pundit/contracts` if the API shape changed.

### Review requirements

- Migrations need a review from an admin, not just any teammate. `prisma/` is
  admin-owned in CODEOWNERS.
- Never edit a migration that has already been merged. Write a new one.
- Renaming a column is two migrations (add, backfill, then drop) once we have
  production data. Doing it in one step drops the data.

## Why some choices look unusual

**Permissions are `String`, not a Postgres enum.** Adding a permission would
otherwise require a migration _and_ a code deploy, and those two would ship out
of order. The source of truth is `PERMISSIONS` in `@pundit/contracts`.

**Sessions are rows, not JWTs.** A suspended member must lose access
immediately. See ADR-0005.

**`isSuperAdmin` is a column, not a role.** If it were a role, whoever can edit
roles could grant it to themselves. See ADR-0006.
