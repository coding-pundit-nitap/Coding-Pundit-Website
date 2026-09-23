# Architecture Decision Records

## What these are

A short document per significant decision, recording what we chose, what else we
considered, and what it costs us.

## Why we keep them

This team turns over every year. Without ADRs, next year's committee inherits a
codebase full of choices with no visible reasoning, and their options are to
follow rules they do not understand or to change things without knowing what
breaks. Both are bad.

An ADR answers the question a new maintainer actually asks: _"why is it like
this, and can I change it?"_

They also record what we **rejected**, which is often the more useful half. "We
considered JWTs and chose sessions because revocation matters" saves the next
person from proposing JWTs and discovering the reason the hard way.

## The records

| #                                              | Decision                                             | Status   |
| ---------------------------------------------- | ---------------------------------------------------- | -------- |
| [0001](0001-monorepo.md)                       | Single monorepo with pnpm and Turborepo              | Accepted |
| [0002](0002-frontend-layering.md)              | Layered frontend with enforced one-way imports       | Accepted |
| [0003](0003-rest-api-with-separate-backend.md) | Separate REST API rather than Next.js route handlers | Accepted |
| [0004](0004-shared-contracts-package.md)       | Shared Zod contracts package                         | Accepted |
| [0005](0005-session-based-authentication.md)   | Server-side sessions rather than JWTs                | Accepted |
| [0006](0006-super-admin-authority.md)          | Super Admin as a flag, not a role                    | Accepted |
| [0007](0007-api-versioning.md)                 | URL-path API versioning                              | Accepted |
| [0008](0008-data-source-boundary.md)           | Feature-level data-source boundary                   | Accepted |
| [0009](0009-git-branching-strategy.md)         | `main` + `develop` + short-lived branches            | Accepted |

## When to write one

Write an ADR when a decision is **hard to reverse** or **shapes how others
work**:

- Adding or removing a core technology
- Changing how apps or packages are organised
- Changing the auth or authorization model
- Changing the API architecture
- Establishing a rule everyone has to follow

**Do not** write one for: which date library to use, a naming preference, how a
single component is built, or anything a PR description covers adequately.

The test: _would someone joining in a year be confused about why this is the way
it is?_

## How

1. Copy [`0000-template.md`](0000-template.md).
2. Number it sequentially. Numbers are never reused.
3. Open it as a PR — the discussion happens in review, before it is accepted.
4. Add it to the table above.

## Changing a decision

**Do not edit an accepted ADR** beyond fixing typos. Write a new one that
supersedes it, and mark the old one `Superseded by ADR-XXXX`.

The old record stays. Knowing that we tried something and moved away from it,
and why, is exactly the context a future maintainer needs — and deleting it is
how a team relitigates the same decision every two years.
