# The monorepo

## Three roots, three meanings

```
apps/       deployable units      — we run these
packages/   shared runtime code   — ships inside an app's bundle
tooling/    shared dev config     — never reaches a user
```

If a new folder does not fit one of these three, that is a design discussion,
not a `mkdir`. The value of three clear buckets disappears the moment there is a
fourth called `common/`.

## The whole tree

```
coding-pundit/
├── apps/
│   ├── web/                  @pundit/web        :3000   public website
│   ├── cms/                  @pundit/cms        :3001   admin portal
│   └── api/                  @pundit/api        :4000   REST API
│
├── packages/
│   ├── ui/                   @pundit/ui                 design system
│   │   └── src/
│   │       ├── components/<Name>/   one folder per component
│   │       ├── lib/cn/
│   │       ├── styles/theme.css     design tokens
│   │       └── types/
│   ├── contracts/            @pundit/contracts          API schemas
│   │   └── src/<domain>/
│   │       ├── constants/           values the schemas build on
│   │       ├── schemas/             Zod — runtime validation
│   │       ├── dto/                 types for data coming IN
│   │       └── types/               types for data going OUT
│   └── db/                   @pundit/db                 Prisma (API only)
│       ├── prisma/schema.prisma     the shape of the database
│       ├── prisma.config.ts         which database to point at
│       └── src/index.ts             the shared client
│
├── tooling/
│   ├── eslint-config/        @pundit/eslint-config
│   │   ├── base.js                  TypeScript correctness
│   │   ├── react.js                 hooks + accessibility
│   │   ├── next.js                  FRONTEND LAYER BOUNDARIES
│   │   └── node.js                  BACKEND LAYER BOUNDARIES
│   └── typescript-config/    @pundit/typescript-config
│       ├── base.json  next.json  node.json  react-library.json
│
├── docs/                     start-here, playbooks, architecture,
│                             conventions, decisions, roadmap
├── scripts/new-section.mjs   pnpm new:section
├── .github/                  CI workflow, PR template, CODEOWNERS
├── .husky/                   commit hooks
├── docker-compose.yml        local Postgres + MinIO
├── pnpm-workspace.yaml       which folders are workspaces
├── turbo.json                task graph and caching
└── package.json              root scripts
```

Everything outside the three workspace roots is repository plumbing: docs, CI,
hooks, and local service definitions. None of it is a package, and none of it is
imported by code.

## What is in each

### `apps/`

| App   | Package       | Port | What it is         |
| ----- | ------------- | ---- | ------------------ |
| `web` | `@pundit/web` | 3000 | The public website |
| `cms` | `@pundit/cms` | 3001 | The admin portal   |
| `api` | `@pundit/api` | 4000 | The REST API       |

Apps may depend on packages. **An app may never import another app.** If the
website and the CMS both need something, it becomes a package — that is what
packages are for.

### `packages/`

| Package             | Who may import it   | Contains                                           |
| ------------------- | ------------------- | -------------------------------------------------- |
| `@pundit/ui`        | `web`, `cms`        | Design system primitives, one folder per component |
| `@pundit/contracts` | `web`, `cms`, `api` | Zod schemas, DTOs, and types for every API shape   |
| `@pundit/db`        | **`api` only**      | Prisma schema and client                           |

`@pundit/db` is restricted by ESLint, not by trust. A Next.js page that _can_
reach the database will eventually be given a query — usually by someone in a
hurry, with good intentions — and at that point the API stops being the only
place our rules live.

### `tooling/`

`@pundit/typescript-config` and `@pundit/eslint-config`. Separate from
`packages/` because they are build-time only. Mixing them in would blur "does
this ship to users?", which is the question you actually need answered when
auditing a bundle.

## The dependency graph

```
  @pundit/web ─┬─▶ @pundit/ui ─────▶ (react, tailwind)
               └─▶ @pundit/contracts ─▶ (zod)

  @pundit/cms ─┬─▶ @pundit/ui
               └─▶ @pundit/contracts

  @pundit/api ─┬─▶ @pundit/contracts
               └─▶ @pundit/db ──────▶ (prisma)
```

Two properties worth noticing:

- **No cycles.** Turborepo builds in dependency order; a cycle would make that
  impossible and is usually a sign that two packages are really one.
- **`ui` depends on nothing of ours.** It cannot import contracts or db, which
  is what keeps it genuinely reusable rather than quietly coupled to our domain.

## Why pnpm

**Strict `node_modules`.** A package can only import what it _declares_. npm and
yarn flatten dependencies, so `apps/web` can import a transitive dependency it
never listed — which then breaks when that dependency updates. pnpm makes that
an error immediately.

**Disk and install speed.** Packages are stored once and hard-linked, which
matters when three apps share React.

**Workspace protocol.** `"@pundit/ui": "workspace:*"` always resolves to the
local package, never to something from the registry with the same name.

## Why Turborepo

`pnpm lint` at the root would lint six packages every time, including the five
you did not touch.

Turborepo caches per-task, per-package, keyed on file contents. Change one file
in `apps/web` and only `apps/web` re-lints; everything else replays from cache
in milliseconds. On CI that is the difference between a two-minute check and a
ten-minute one — and a slow CI is one people learn to ignore.

It also understands the dependency graph: `pnpm build` builds `@pundit/ui`
before the apps that use it, without anyone maintaining an order.

Why not Nx: more capable, considerably more to learn. Our task graph is simple
and the team turns over yearly. → [ADR-0001](../decisions/0001-monorepo.md)

## Working with workspaces

```bash
pnpm install                              # always from the root
pnpm --filter @pundit/web dev             # run one app
pnpm --filter @pundit/web add date-fns    # add a dependency to one app
pnpm --filter @pundit/web... build        # build it and what it depends on
```

**Never run `pnpm install` inside an app folder.** It creates a nested
`node_modules` that shadows the workspace and produces confusing resolution
bugs.

## Adding a package: the bar

Do not create a package because code is shared by two files. Create one when
**all** of these hold:

1. Two or more apps need it (or clearly will).
2. It has a coherent purpose you can state in one sentence.
3. Its API is stable enough that changing it will not break its consumers weekly.

A package has real costs: another `package.json`, another tsconfig, another
build edge, another thing to version in your head. Shared code inside one app is
free. Move it out when the second app needs it — not before.

Checklist if you do:

- `package.json` with `"name": "@pundit/<name>"` and `"private": true`
- `tsconfig.json` extending the right `@pundit/typescript-config` preset
- `eslint.config.mjs` using the right `@pundit/eslint-config` export
- `src/index.ts` as the public surface
- `README.md` saying what belongs in it and what does not

One gotcha: typed lint rules need every `.ts` file to be inside some
`tsconfig.json`. If you add a root-level config file such as `vitest.config.ts`,
add it to that package's `include` array or lint will fail with "not found by
the project service".
