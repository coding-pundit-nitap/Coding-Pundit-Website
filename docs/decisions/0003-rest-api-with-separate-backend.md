# ADR-0003: A separate Fastify REST API rather than Next.js route handlers

- **Status:** Accepted
- **Date:** 2026-09-23
- **Deciders:** Coding Pundit maintainers

## Problem

Both frontends need data. Do we build a separate backend service, or use
Next.js route handlers and server actions inside the apps?

## Context

- Two frontends need the same data. The CMS writes it; the website reads it.
- The two have very different security profiles: one is public and indexed, the
  other is an admin tool with privileged actions.
- Contributors are learning. The architecture should make the _right_ thing the
  easy thing.

## Decision

A standalone Fastify + TypeScript service exposing a versioned REST API at
`/api/v1`. It is the only process with database access.

## Alternatives considered

### Next.js route handlers and server actions

Genuinely attractive: no third app, no CORS, no separate deployment, and server
actions are a pleasant way to write mutations.

Rejected for three reasons.

**Two frontends would need the logic twice.** Route handlers live inside an app.
The website and the CMS both need "list published events", so either one app
calls the other (a backend with extra steps) or the logic exists twice — and the
second copy is the one that forgets the permission check.

**The security profiles differ too much to share a deployment.** The public site
should be aggressively cached and world-readable. The CMS is an admin tool that
should arguably not even be reachable from outside the campus network. Merging
them means the strictest requirement applies to both, or the loosest does.

**Database access would be one import away from any component.** Server
components can query the database directly. That is convenient, and it is
exactly how a `prisma.event.findMany()` ends up in a page — with no permission
check, because the page author was not thinking about permissions. Putting the
database behind a network boundary means there is one place where rules live,
and no shortcut around it.

### GraphQL

Rejected on learning cost against benefit. GraphQL solves over-fetching and
client-specified queries; we have two first-party clients and control both, so
we can simply build the endpoints they need. The schema, resolver, and caching
concepts are a real barrier for contributors learning web development, and REST
is knowledge they will use again.

### tRPC

End-to-end type safety with no code generation, and it fits a TypeScript
monorepo well.

Rejected because it couples the client tightly to the server's procedure
definitions, which is exactly the coupling we might later need to break — for a
mobile app, an alumni portal, or an institute integration. REST plus a shared
contracts package gets us most of the type safety
([ADR-0004](0004-shared-contracts-package.md)) while staying a boundary anyone
can call with `curl`. Being able to test an endpoint with `curl` is worth a lot
when you are teaching people how HTTP works.

### Fastify vs Express vs NestJS

Express is the best-known but is minimal to the point that every project invents
its own structure, and its TypeScript support is bolted on.

NestJS provides structure, but through decorators, dependency injection, and
modules — a large conceptual load for contributors who are still learning
JavaScript.

Fastify sits between them: fast, schema-first (which pairs naturally with our
Zod contracts), first-class TypeScript, and a plugin model that is just
functions. The structure we want is imposed by our own conventions and lint
rules, which are written down and explainable, rather than by a framework's
opinions.

## Consequences

**Easier**

- One place where business rules and permission checks live.
- Both frontends consume the same API, so behaviour cannot diverge.
- The API can serve future clients without rework.
- Backend and frontend work can proceed in parallel against an agreed contract.
- Endpoints are testable with `curl` and with `app.inject()`.

**Harder, or costly**

- A third app to run, deploy, and monitor.
- CORS and cookie configuration must be right for cross-origin auth.
- Local development needs the API and a database running for data-driven work —
  mitigated in Phase 1 by the data-source boundary
  ([ADR-0008](0008-data-source-boundary.md)).
- A network hop that a route handler would not have. Irrelevant at our scale.

## Revisit when

The CMS and the website merge into one product, or the API only ever serves a
single client and the extra deployment stops paying for itself.
