# Database

PostgreSQL, managed through Prisma.

- Schema (the shape): [`packages/db/prisma/schema.prisma`](../../packages/db/prisma/schema.prisma)
- Connection config (which database): [`packages/db/prisma.config.ts`](../../packages/db/prisma.config.ts)

Prisma 7 keeps these separate, so the schema is identical everywhere and only
the config changes between environments.

## What is modelled today

Identity and authorization only:

| Model            | Purpose                                                             |
| ---------------- | ------------------------------------------------------------------- |
| `User`           | A member with a CMS account, their status, and the Super Admin flag |
| `Session`        | A logged-in browser                                                 |
| `Role`           | A position in the club — President, Technical Lead, ...             |
| `RolePermission` | Which permissions a role grants                                     |
| `UserRole`       | Which roles a user holds                                            |
| `AuditLog`       | An append-only record of privileged actions                         |

**Content tables are deliberately absent.** Guessing at `Event`,
`Announcement`, and `Gallery` before we know the real editorial workflow would
produce tables we then have to migrate away from. Adding a table later is cheap;
unpicking a wrong one that already has rows and code is not.

The convention for when we do add them is written at the bottom of the schema
file.

## Three choices worth explaining

### Permissions are `String`, not a Postgres enum

An enum would make adding a permission require a migration _and_ a code deploy —
and those two would inevitably ship in the wrong order, breaking either the
check or the data. The source of truth is `PERMISSIONS` in `@pundit/contracts`,
which ships with the code that reads it.

### `isSuperAdmin` is a column, not a role

If it were a role, whoever can edit roles could grant it to themselves. As a
column with no API that writes it, privilege escalation is not something the
system can express — rather than something it checks carefully and might one day
check wrongly. → [ADR-0006](../decisions/0006-super-admin-authority.md)

### Account status is separate from roles

"Is this person allowed in?" and "what may they do once inside?" are different
questions. Collapsing them produces states that should not exist: a user who is
approved but role-less, or suspended but still listed as President.

## Making a schema change

Migrations are the hardest change to undo, so they get extra process.

1. **Discuss first.** Open an issue describing the tables and columns, and why.
   A schema change affects the API, both frontends, and existing rows.
2. Edit `packages/db/prisma/schema.prisma`.
3. ```bash
   pnpm db:migrate --name add_event_table
   ```
4. **Read the generated SQL** in `packages/db/prisma/migrations/`. This is the
   actual change; the schema file only describes it.
5. **Commit the SQL.** A migration that is not committed does not exist for
   anyone else.
6. Update `@pundit/contracts` if the API shape changed.
7. Flag it in your PR description — especially any `DROP`.

### Rules

- **Never edit a merged migration.** Someone has already run it. Write a new one.
- **Migrations need an admin's review**, not just any teammate's. `prisma/` is
  admin-owned in CODEOWNERS, so GitHub requests one automatically.
- **Renaming a column is three steps** once there is production data: add the
  new column, backfill it, then drop the old one in a later migration. Doing it
  in one step drops the data.
- **Additive changes are safe. Destructive ones are not.** Adding a nullable
  column is fine. Dropping a column or making one `NOT NULL` needs a plan for
  existing rows.

## Conventions

| Thing       | Convention                               | Example               |
| ----------- | ---------------------------------------- | --------------------- |
| Model name  | Singular PascalCase                      | `User`, `AuditLog`    |
| Table name  | Plural snake_case via `@@map`            | `users`, `audit_logs` |
| Field name  | camelCase in Prisma                      | `createdAt`           |
| Primary key | `String @id @default(uuid()) @db.Uuid`   |                       |
| Timestamps  | `createdAt` + `updatedAt` on every table |                       |

**Why UUIDs rather than auto-increment integers:** sequential ids leak
information. `/members/47` tells anyone the club has about 47 members, and
`/members/46` is a guessable URL. UUIDs also let us generate an id before
insertion, which matters for offline-first and for batch imports.

### Indexes

Add an index when a column appears in a `WHERE`, `ORDER BY`, or join on a table
that will grow. Do not index everything — each index slows writes and costs
storage. If you add one, say in the PR which query it serves.

## Backups

Production backups are Phase 4, covered in
[11-deployment.md](11-deployment.md). Until then the only data is on
developers' machines and is expendable.

Once real data exists, the rule is: **a backup nobody has restored is not a
backup.** Restoring is part of the runbook, not a thing we find out about during
an incident.
