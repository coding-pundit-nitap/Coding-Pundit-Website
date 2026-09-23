# ADR-0001: Use a single monorepo with pnpm workspaces and Turborepo

- **Status:** Accepted
- **Date:** 2026-09-23
- **Deciders:** Coding Pundit maintainers

## Problem

The platform has three deployable pieces — public website, CMS, API — plus code
all three need. One repository or several?

## Context

- A volunteer student team, mostly juniors, with members rotating yearly.
- Most people will work across more than one app: the same person builds the
  events page and the events endpoint.
- The API's response shapes are consumed by both frontends. Keeping them in sync
  is the main correctness risk in the whole system.
- Nobody is available to maintain release tooling for internal packages.

## Decision

One repository, with pnpm workspaces for dependency management and Turborepo for
task orchestration and caching.

```
apps/       web, cms, api
packages/   ui, contracts, db
tooling/    typescript-config, eslint-config
```

## Alternatives considered

### Separate repositories per app

The standard answer for independently deployed services, and it gives each app
clean ownership and independent history.

Rejected because sharing code between them requires publishing versioned
packages to a registry. A change to a response shape then becomes: publish
`@pundit/contracts@1.4.0`, open a PR in the web repo, open a PR in the CMS repo,
open a PR in the API repo, and land them in the right order. With a volunteer
team working around exams, some of those PRs sit for a week — and a half-applied
contract change is a broken site.

The cost of coordination is paid by exactly the people least equipped to absorb
it.

### One Next.js app with API route handlers

Fewest moving parts. Seriously considered.

Rejected for the reasons in [ADR-0003](0003-rest-api-with-separate-backend.md) —
chiefly that the public site and the admin portal have very different security
profiles and should not share a deployment.

### Monorepo with npm or yarn workspaces

Both work. pnpm was chosen for its strict `node_modules` layout: a package can
only import what it declares. npm and yarn flatten dependencies, so `apps/web`
can import a transitive dependency it never listed — which then breaks when that
dependency updates, in a way that is genuinely hard to diagnose.

pnpm also stores packages once and hard-links them, which matters with three
apps sharing React.

### Monorepo with Nx instead of Turborepo

Nx is more capable: generators, dependency graph visualisation, more
sophisticated task running.

Rejected on learning cost. Our task graph is six packages and five task types.
Turborepo's config is a 30-line `turbo.json` a junior can read in one sitting;
Nx introduces concepts that would need explaining to every new contributor for
capability we would not use.

## Consequences

**Easier**

- A change spanning the API and the website is one PR, reviewed once.
- Contract changes break `pnpm typecheck` on every consumer, in CI, before merge.
- One `pnpm install`, one lint config, one CI pipeline.
- A new contributor clones once and has the whole system.

**Harder, or costly**

- Every CI run touches the whole repo. Turborepo's cache mitigates this, but a
  cold cache is slower than a small single-app build.
- Deployment must select which app to build and ship — extra config in Phase 4.
- Git history mixes all three apps; `git log` needs path filtering to be useful.
- Repository-wide changes (a lint rule, a TypeScript upgrade) affect everyone at
  once, so they need more care.

## Revisit when

An app needs genuinely independent release cadence or ownership by a different
team, or repository-wide CI becomes slow enough that people start working around
it.
