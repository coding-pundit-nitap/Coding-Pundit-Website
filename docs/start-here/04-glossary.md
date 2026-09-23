# Glossary

Words we use in issues, reviews, and docs — and precisely what we mean.

## Repository shape

**Monorepo** — One Git repository holding several related projects. Ours holds
three apps and three shared packages.

**Workspace / package** — Any folder with its own `package.json` that pnpm
manages. `apps/web`, `packages/ui`, and `tooling/eslint-config` are all
workspaces.

**App** — Something we deploy and run: the website, the CMS, the API.

**Shared package** — Code used by more than one app, shipped inside their
bundles rather than deployed on its own.

## Frontend

**Route** — A URL, defined by a file in `app/`. `app/events/page.tsx` → `/events`.

**Page** — The component a route renders. It composes sections and does little
else.

**Section** — One visible band of one page: the homepage hero, the events list
on the homepage. Page-specific by nature. Lives in `sections/<page>/<slot>/`.

**Feature** — Everything about one domain: what an Event _is_, how to fetch one,
how to display one. Reusable across pages. Lives in `features/<domain>/`.

> If deleting the page makes the code pointless → section.
> If the code would still be useful elsewhere → feature.
> Full explanation: [architecture/04-sections-and-features.md](../architecture/04-sections-and-features.md)

**UI primitive** — A generic, domain-free component: `Button`, `Input`, `Card`.
Lives in `packages/ui`. It does not know what an event is.

**Layout** — Shared chrome wrapping many pages — header, footer, navigation.

**View model** — A small shape built for one view, mapped from a domain object.
`NewsArticle` → `NewsTickerItem`. It stops the UI depending on fields it does
not show, so an API change touches one mapping instead of every component.

**Skeleton** — A grey placeholder the same size as the real content, shown while
data loads so the page does not jump.

**Barrel file** — An `index.ts` that re-exports a module's public surface. It
defines what outsiders may import, and therefore what you are free to change
inside.

**Server Component / Client Component** — Next.js: server components render on
the server and can fetch data directly; client components carry `'use client'`
and run in the browser. Default to server; reach for client only when you need
state, effects, or browser APIs.

## Backend

**Route handler** — The function answering one HTTP request. Thin: validate,
call a service, return.

**Service** — Business rules for a domain. Knows nothing about HTTP.

**Repository** — Database queries for a domain. Knows nothing about business
rules.

**Plugin** — Fastify's unit of cross-cutting behaviour: error handling, auth,
CORS.

**Contract** — A Zod schema in `@pundit/contracts` describing what an endpoint
accepts and returns. One definition, used by the API to validate and by both
frontends to type.

**Envelope** — The consistent wrapper on every response: `{ data }` on success,
`{ error, requestId }` on failure.

**Migration** — A recorded, reviewable SQL change to the database schema.

## Auth

**Authentication** — _Who is this?_ Checking email and password.

**Authorization** — _What may they do?_ Checking permissions.

**Account status** — Where a member sits in the approval lifecycle: `PENDING`,
`ACTIVE`, `REJECTED`, `SUSPENDED`. Separate from roles.

**Role** — A named position stored in the database: President, Technical Lead,
Events Lead. A bundle of permissions.

**Permission** — One capability, defined in code as a string like
`content:publish`. Roles grant permissions; code checks permissions.

**Super Admin** — The one account that can approve members and manage roles. It
is a flag on the user record, deliberately _not_ a role, so it cannot be granted
through the CMS. See [ADR-0006](../decisions/0006-super-admin-authority.md).

**Session** — A row in the database plus an httpOnly cookie in the browser.
Deleting the row logs the user out immediately.

## Process

**ADR** — Architecture Decision Record. A short document capturing a significant
decision, the alternatives, and the consequences. In
[docs/decisions/](../decisions/).

**`develop`** — The integration branch. All feature work merges here first.

**`main`** — Production. Only ever updated from `develop` via a release PR.

**Squash merge** — Collapsing a PR's commits into one on merge, so `develop`
reads as one entry per change.

**Rebase** — Replaying your commits on top of newer ones, keeping history linear.

**`--force-with-lease`** — A safe force push: it refuses if someone else has
pushed commits you have not seen.

**CI** — The automated checks on every PR: format, lint, typecheck, test, build.
Green CI is required to merge.
