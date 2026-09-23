# ADR-0009: `main` + `develop` with short-lived work branches

- **Status:** Accepted
- **Date:** 2026-09-23
- **Deciders:** Coding Pundit maintainers

## Problem

What branching model do we use, given a team of mostly-junior volunteers whose
availability varies with the academic calendar?

## Context

- Contributors are learning Git. Many will open their first pull request here.
- Work arrives unevenly — bursts between exams, near-silence during them.
- `main` is the club's public face. A broken homepage during a recruitment drive
  is a real cost.
- Nobody is available to babysit a complex release process.

## Decision

Two protected long-lived branches and short-lived work branches:

```
<type>/<issue>-<desc>  ──PR──▶  develop  ──release PR──▶  main
```

- Nobody pushes directly to `main` or `develop`, admins included — even a
  merge goes through the PR review, not a direct push.
- Work branches are named `feat/42-homepage-hero`.
- PRs into `develop` are squash-merged.
- `develop` into `main` is a merge commit, tagged.
- Hotfixes branch from `main` and are immediately back-merged into `develop`.

Conventional Commits, enforced by a commit hook.

## Alternatives considered

### Trunk-based development (everything onto `main`)

What many strong teams do, and it has real advantages: no drift, no
reconciliation, continuous integration in the literal sense.

Rejected for two specific reasons.

**It puts first-time contributors one approval away from production.** Trunk-based
development works because of feature flags, strong test coverage, and a culture
of very small changes. We have none of those yet. The integration branch is the
compensating control while we build them.

**Our work does not arrive continuously.** Trunk-based assumes a steady flow of
small merges. Ours arrives in bursts around the academic calendar, and several
half-finished streams landing together benefit from somewhere to settle that is
not the live site.

This is the alternative most worth revisiting as the project matures.

### Git Flow (`main`, `develop`, `release/*`, `hotfix/*`, `feature/*`)

The classic model, and ours is a deliberate simplification of it.

Rejected in full because release branches add a step we do not need. We ship
from `develop` to `main` directly; there is no period of stabilising a release
candidate while new work continues, because our release cadence is short enough
that `develop` _is_ the release candidate.

We kept the hotfix path, because production emergencies are real.

### GitHub Flow (branch off `main`, PR, merge, deploy)

Simpler than ours, and excellent for continuously deployed products.

Rejected for the same reason as trunk-based: it makes every merge a production
candidate, which is a lot of trust to place in a review process operated by
people who are still learning.

## Consequences

**Easier**

- One gate between a first-time contributor and the live site.
- `develop` can be integration-tested as a whole before release.
- Squash merges keep `develop` readable — one entry per change.
- Release history on `main` is a clean list of what shipped when.
- A standard model contributors will meet again in industry.

**Harder, or costly**

- **`develop` drifts from `main`.** This is the real cost. We mitigate it by
  releasing frequently; a long gap makes the release PR large and risky.
- One more merge step per change.
- Hotfixes must be back-merged, and forgetting to do so silently loses the fix
  at the next release. It is in the workflow doc; it will still be forgotten at
  least once.
- Contributors must understand rebasing to keep branches current.

## Revisit when

Test coverage and CI are strong enough that `develop` stops catching things —
at which point trunk-based becomes the simpler and better option, and this ADR
should be superseded.
