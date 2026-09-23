# Onboarding

Welcome to the Coding Pundit platform. This page gives you the shape of the
whole project.

> **Not your first stop.** If you just joined, read
> [Day one](00-day-one.md) instead — ten minutes, and enough to start working.
> Come back here when you are curious how the rest fits together.

## What we are building

The official digital platform for Coding Pundit, the coding club of NIT
Arunachal Pradesh. Two products, one shared backend:

1. **The public website** — what students, visitors, recruiters, and faculty
   see: events, announcements, projects, achievements, the team.
2. **The CMS** — the private tool authorised club members use to manage what
   appears on that website.

## Why the repository looks the way it does

This project has an unusual constraint: **the team changes every year.** Members
graduate, new juniors join, and whoever inherits the codebase has to understand
it without the people who wrote it.

Almost every architectural decision here follows from that. We optimise for the
developer who joins next year and has never spoken to you. That is why:

- folders have READMEs explaining what belongs in them,
- architecture rules are enforced by the linter rather than by memory,
- decisions are recorded with their reasoning in `docs/decisions/`,
- code lives near the thing it is about, so you can find it by guessing.

It is also why the codebase will sometimes feel stricter than a personal
project. The strictness is not ceremony — each rule exists because its absence
produces a specific mess we would rather not inherit.

## The shape of the repository

```
coding-pundit/
├── apps/                 things we deploy
│   ├── web/              public website        (Next.js)
│   ├── cms/              admin portal          (Next.js)
│   └── api/              REST API              (Fastify)
├── packages/             shared code that ships inside apps
│   ├── ui/               design system: Button, Input, Card
│   ├── contracts/        API request/response schemas — the shared truth
│   └── db/               Prisma schema and client (API only)
├── tooling/              shared developer config (TypeScript, ESLint)
└── docs/                 you are here
```

One repository rather than several, so a change that spans the API and the
website is one pull request and one review. The reasoning is in
[ADR-0001](../decisions/0001-monorepo.md).

## The technology, and why

| Layer      | Choice                      | In one line                                                                     |
| ---------- | --------------------------- | ------------------------------------------------------------------------------- |
| Frontend   | Next.js + TypeScript        | Server rendering matters for a public site people should find via search        |
| Backend    | Fastify + TypeScript        | Small, fast, schema-first; one language across the stack                        |
| Database   | PostgreSQL + Prisma         | Relational data with a typed client that catches query mistakes at compile time |
| Monorepo   | pnpm workspaces + Turborepo | Strict dependencies, and CI only rebuilds what changed                          |
| Styling    | Tailwind CSS v4             | Styles live with the markup; no orphaned CSS files                              |
| Validation | Zod                         | One schema validates at runtime _and_ generates the TypeScript type             |

Each of these has an ADR in [docs/decisions/](../decisions/) with the
alternatives we considered.

## What is built, and what is not

**Today (Phase 1)** — the repository foundation, documentation, conventions, and
the public website. The site renders from local content modules; there is no
backend yet, and it does not need one to be useful.

**Next** — the API and authentication (Phase 2), then the CMS with real content
(Phase 3), then media storage and deployment (Phase 4).

See [roadmap.md](../roadmap.md). Knowing which phase you are in matters: it
tells you whether a missing piece is a bug or simply not built yet.

## How we work

- Work is tracked as GitHub issues. Pick one, or ask a maintainer.
- Every change goes through a pull request. Nobody pushes to `main` or
  `develop` directly, admins included.
- Maintainers write and open PRs; admins review, approve, and merge. See
  [conventions/05-pull-requests-and-review.md](../conventions/05-pull-requests-and-review.md).
- Green CI plus an admin's approval, before merge.
- Ask early. A question in the issue thread costs five minutes; a wrong
  approach discovered in review costs your afternoon.

## What is expected of you

**Read before you write.** Most "where does this go?" questions are answered by
the README in the folder you are already looking at.

**Search before you build.** Duplicating an existing component is the single
most common way this kind of codebase decays. Grep first.

**Small pull requests.** One change, reviewable in fifteen minutes. A 40-file PR
will sit unreviewed for a week and that is nobody's fault but its size.

**Say when you are stuck.** Being stuck is information, not failure. Being stuck
silently for three days is the only version that costs the team anything.

## Next

→ [02-local-setup.md](02-local-setup.md)
