# ADR-0007: Version the API in the URL path

- **Status:** Accepted
- **Date:** 2026-09-23
- **Deciders:** Coding Pundit maintainers

## Problem

The API will need breaking changes. How do we make them without breaking the
two frontends at the moment of deploy?

## Context

All three apps live in one repository and are deployed together, so it is
tempting to skip versioning entirely: change the API and its consumers in the
same PR.

That works while deploys are atomic. It stops working when:

- deploys are not simultaneous, and for a few minutes an old frontend talks to a
  new API;
- a browser has the old frontend cached and keeps using it after a deploy;
- someone reverts one app but not the others.

With a volunteer team, "we will deploy all three in exact lockstep" is a plan
that fails on the first busy week.

## Decision

Version in the URL path: everything under `/api/v1`. Routes are mounted from
`apps/api/src/routes/v1.routes.ts`.

A breaking change adds `routes/v2.routes.ts` and runs both versions while the frontends
migrate. `v1` is removed only when nothing calls it.

**What counts as breaking:** removing or renaming a field, changing a type,
adding a required request field, changing status codes or error codes, changing
what an endpoint means.

**What does not:** adding an optional request field, adding a response field,
adding an endpoint, changing a human-readable message.

## Alternatives considered

### No versioning

Simplest, and defensible for a purely internal API deployed atomically.

Rejected because our deploys will not be reliably atomic and browsers cache. The
cost of versioning is one path segment; the cost of not having it is a class of
outage that appears at the worst moment.

### Header-based versioning (`Accept: application/vnd.pundit.v2+json`)

More RESTful in the purist sense, and it keeps URLs stable across versions.

Rejected on debuggability. `curl http://localhost:4000/api/v1/events` works in a
browser address bar and in any tutorial a contributor has read. A custom Accept
header cannot be typed into a browser, does not survive being pasted into a bug
report, and is invisible in a server log. For a team learning HTTP, the URL
being self-describing is worth more than protocol purity.

### Per-endpoint versioning

Finer-grained, avoids bumping everything for one change.

Rejected because it produces a matrix nobody can hold in their head:
`/events/v2`, `/members/v1`, `/roles/v3`. One version for the whole surface is
one fact to remember.

## Consequences

**Easier**

- Breaking changes are possible without coordinated deploys.
- The version is visible in every URL, log line, and bug report.
- Old and new clients can coexist during a migration.

**Harder, or costly**

- Every URL carries `/v1`, which will look redundant for as long as there is
  only one version.
- Running two versions means two code paths, and there is a real risk of leaving
  `v1` alive forever. Removing a version should be a tracked task, not a hope.
- Contributors must learn what counts as breaking.

## Revisit when

We reach v2 and learn what the migration actually costs, or the API acquires
third-party consumers with their own upgrade timelines.
