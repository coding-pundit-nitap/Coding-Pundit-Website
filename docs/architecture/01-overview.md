# Architecture overview

The whole system in one page. Everything else in this folder is a zoom-in.

> **Not your first stop.** New here? [Day one](../start-here/00-day-one.md) is
> four minutes and enough to start working. This page is for when you want to
> see how the pieces fit.

## The picture

```
                      ┌──────────────────────┐
  students,           │   apps/web           │
  visitors,  ────────▶│   public website     │──┐
  recruiters          │   Next.js            │  │
                      └──────────────────────┘  │
                                                │  HTTPS, JSON
                      ┌──────────────────────┐  │  /api/v1/*
  club members ──────▶│   apps/cms           │──┤
  (authorised)        │   admin portal       │  │
                      │   Next.js            │  │
                      └──────────────────────┘  │
                                                ▼
                                    ┌───────────────────────┐
                                    │   apps/api            │
                                    │   Fastify + TypeScript│
                                    │   the only writer     │
                                    └───────────┬───────────┘
                                                │ Prisma
                                    ┌───────────▼───────────┐
                                    │   PostgreSQL          │
                                    └───────────────────────┘
                                    ┌───────────────────────┐
                                    │   MinIO (Phase 4)     │
                                    │   images, documents   │
                                    └───────────────────────┘

  shared:  packages/ui         design system, used by both frontends
           packages/contracts  API schemas, used by all three apps
           packages/db         Prisma client, used ONLY by apps/api
```

## The five decisions everything else follows from

### 1. One repository

A change that touches the API and the website is one pull request, reviewed
once, merged once. Across three repositories it would be three PRs that must
land in the right order, and a contract change that half-lands is a broken site.
→ [ADR-0001](../decisions/0001-monorepo.md)

### 2. The API is the only door to the database

Both frontends talk HTTP. Neither can import Prisma — the linter rejects it.

This is not purity. It means every rule about who may publish an event exists in
exactly one place. Two doors means two implementations of the same rule, and the
second one is the one that forgets the permission check.
→ [ADR-0003](../decisions/0003-rest-api-with-separate-backend.md)

### 3. Contracts are written once

Every request and response shape is a Zod schema in `@pundit/contracts`. The API
validates with it; the frontends derive their types from it.

Change a field name and `pnpm typecheck` fails in CI on every consumer, before
merge. Without this, the same shape is typed three times and the copies drift
silently until something breaks in production.
→ [ADR-0004](../decisions/0004-shared-contracts-package.md)

### 4. Frontend imports flow one way

```
app/ → sections/ → features/ → components/ → lib/, config/, @pundit/ui
```

Never upward, never sideways between siblings. ESLint enforces it.

A codebase where anything may import anything becomes one where changing a
component means reading the whole app to find out what breaks. One-way
dependencies mean the blast radius of a change is knowable.
→ [03-frontend-architecture.md](03-frontend-architecture.md), [ADR-0002](../decisions/0002-frontend-layering.md)

### 5. Backend layers flow one way too

```
routes → services → repositories → Prisma
```

Routes never query the database. Services never touch `request` or `reply`.
ESLint enforces both.
→ [06-backend-architecture.md](06-backend-architecture.md)

## Repository structure

```
coding-pundit/
├── apps/                       deployable units — we run these
│   ├── web/                    public website        Next.js
│   │   └── src/
│   │       ├── app/            routes
│   │       ├── sections/       page bands
│   │       ├── features/       domains: events, news
│   │       ├── components/     app-wide shared
│   │       ├── lib/ config/ types/
│   │       └── */README.md     what belongs in each folder
│   ├── cms/                    admin portal          Next.js, same shape
│   └── api/                    REST API              Fastify
│       └── src/
│           ├── modules/<domain>/
│           │   ├── controllers/    HTTP surface
│           │   ├── services/       business rules
│           │   ├── repositories/   Prisma queries
│           │   └── interfaces/
│           ├── plugins/        cross-cutting (error handler, auth)
│           ├── lib/            errors, http helpers
│           ├── config/         env schema + parsed config
│           └── routes/         mounts modules under /api/v1
│
├── packages/                   shared runtime code — ships inside an app
│   ├── ui/                     design system, one folder per component
│   ├── contracts/              API schemas   <domain>/{constants,schemas,dto,types}
│   └── db/                     Prisma schema + client   (API only)
│
├── tooling/                    shared dev config — never ships
│   ├── eslint-config/          the architecture rules, as lint rules
│   └── typescript-config/
│
├── docs/
│   ├── start-here/             onboarding
│   ├── playbooks/              step-by-step recipes
│   ├── architecture/           you are here
│   ├── conventions/            how we write code
│   └── decisions/              ADRs — why things are this way
│
├── scripts/                    pnpm new:section
├── .github/                    CI, PR template, CODEOWNERS
└── docker-compose.yml          local Postgres + MinIO
```

Three workspace roots, three meanings: `apps/` is deployed, `packages/` ships
inside an app's bundle, `tooling/` never reaches a user. A folder that fits none
of the three is a design discussion, not a `mkdir`.

## Where things live

| I am working on...                      | Go to                                      |
| --------------------------------------- | ------------------------------------------ |
| A band of a page                        | `apps/web/src/sections/<page>/<slot>/`     |
| A new URL                               | `apps/web/src/app/<route>/page.tsx`        |
| Something about events, news, team      | `apps/web/src/features/<domain>/`          |
| A reusable button, input, dialog        | `packages/ui/src/components/<Name>/`       |
| An admin screen                         | `apps/cms/src/features/<domain>/`          |
| An API endpoint                         | `apps/api/src/modules/<domain>/`           |
| The shape of an API request or response | `packages/contracts/src/<domain>/schemas/` |
| The database schema                     | `packages/db/prisma/schema.prisma`         |

Not sure? → [playbooks/where-does-this-code-go.md](../playbooks/where-does-this-code-go.md)

## What this architecture is guarding against

Every rule here exists because of a specific failure mode we have seen in
student projects that outlive their authors:

| Failure                               | What prevents it                                                        |
| ------------------------------------- | ----------------------------------------------------------------------- |
| A 900-line `HomePage.tsx`             | Pages compose sections and nothing else                                 |
| Four slightly different event cards   | Features own their domain components; promotion to shared is deliberate |
| `utils.ts` that everything imports    | No `utils` folder; files named for what they do                         |
| A component nobody dares change       | One-way imports make dependents findable                                |
| Frontend and backend types drifting   | One contracts package, typechecked in CI                                |
| A member granting themselves admin    | Super Admin is a flag with no API that writes it                        |
| "Why is it like this?" — nobody knows | ADRs record the reasoning, not just the outcome                         |

## Deliberately not built yet

Authentication, the CMS, object storage, Docker deployment, CI/CD beyond checks,
monitoring. All are designed for in these documents and scheduled in
[roadmap.md](../roadmap.md).

What **is** built: the public website's architecture, two reference features
(`events`, `news`), three reference sections covering both the plain and the
interactive shapes, the API's foundation with one reference module, and the
contracts and database schema for identity and authorization.

Designing for them now costs a paragraph. Building them now would cost months
before the club has a website.
