# ADR-0004: A shared Zod contracts package as the single source of API truth

- **Status:** Accepted
- **Date:** 2026-09-23
- **Deciders:** Coding Pundit maintainers

## Problem

Three apps must agree on what every API request and response looks like. How do
we stop them drifting apart?

## Context

Without a shared definition, the same shape gets written three times: once in
the Fastify route's validation, once in the website's types, once in the CMS's
types.

Those three copies drift. Someone renames `startDate` to `startsAt` in the API,
updates the CMS because that is what they were working on, and forgets the
website. The website compiles perfectly — its type still says `startDate` — and
shows `undefined` in production.

That class of bug is invisible to the type checker, which makes it exactly the
kind we should design out rather than rely on care to avoid.

## Decision

`packages/contracts` holds a Zod schema for every request and response shape.
TypeScript types are derived with `z.infer`, never written separately.

- `apps/api` validates incoming requests with the schema.
- `apps/web` and `apps/cms` derive their types from it.
- Changing a field breaks `pnpm typecheck` on every consumer, in CI, before
  merge.

The package's only runtime dependency is `zod`. It never imports Prisma, React,
or Fastify.

## Alternatives considered

### Generate types from an OpenAPI spec

The industry-standard approach, and it produces documentation for free.

Rejected for the generation step. Generated types must be regenerated and
committed, which means they can be stale, and a stale generated type is worse
than no type because it is trusted. It also adds a build step to a repo where we
are trying to keep the number of things-that-must-be-run low. Fastify can
produce an OpenAPI document _from_ our Zod schemas later if we want the docs.

### Share Prisma's generated types

Tempting: they already exist and they are accurate about the database.

Rejected because a database row and an API response are different things, and
conflating them is a security problem rather than a style one. The `User` row
has `passwordHash`; the `User` response must not. If the frontend's type is the
Prisma type, nothing stops a `select` change from leaking that field — the types
would agree, because they are the same type.

Keeping them separate means serialising through a contract schema, which is what
makes the leak impossible rather than merely unlikely.

### Duplicate types in each app

What happens by default. Rejected — it is the problem statement.

### Zod vs alternatives (Valibot, TypeBox, io-ts)

Zod chosen for ecosystem maturity, error message quality, and being the schema
library contributors are most likely to have seen. Valibot is smaller; that
matters for bundle size, and the contracts package is mostly used for types on
the client, so the runtime cost is limited. Revisit if client bundle size
becomes a problem.

## Consequences

**Easier**

- One definition per shape. Drift is impossible, not merely discouraged.
- Validation and typing come from the same declaration.
- A breaking API change is caught in CI, in the same PR.
- The contracts package doubles as readable API documentation.

**Harder, or costly**

- Contributors must learn Zod before writing an endpoint.
- A contract change is a cross-app change, so PRs touching it are larger and
  need more care.
- Discipline required: it is always possible to declare a type locally instead.
  Reviewers should push back on that.
- Zod ships to the client where schemas are used at runtime.

## Revisit when

We need to serve third-party API consumers (OpenAPI becomes worth generating),
or client bundle size makes a lighter validator worthwhile.
