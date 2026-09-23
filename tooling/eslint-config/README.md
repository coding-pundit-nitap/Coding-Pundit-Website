# @pundit/eslint-config

Shared ESLint flat configs.

| Export    | Used by                | What it adds                                         |
| --------- | ---------------------- | ---------------------------------------------------- |
| `./base`  | everything             | TypeScript correctness rules, Prettier compatibility |
| `./react` | `packages/ui`          | React hooks rules, accessibility rules               |
| `./next`  | `apps/web`, `apps/cms` | React rules **+ frontend layer boundaries**          |
| `./node`  | `apps/api`             | Node globals **+ backend layer boundaries**          |

## Why boundaries live here

Architecture that only exists in a document drifts. Every rule in `next.js` and
`node.js` maps to a rule written in `docs/`, so the linter tells you the moment
you cross a line — with a message that says what to do instead.

If a boundary rule blocks something that is genuinely correct, that is a design
conversation, not a reason to add `// eslint-disable`. Open an issue.

## Why ESLint is pinned to 9.x

ESLint 10 is released, but `eslint-config-next` still ships a parser built
against ESLint 9's scope manager — linting any file in a Next.js app under
ESLint 10 crashes with `scopeManager.addGlobals is not a function`.

We track the newest version the **whole toolchain** supports, not the newest
version that exists. The same reasoning pins TypeScript to 5.9; see
`tooling/typescript-config/README.md`.

## Typed linting

Rules that need type information (currently `consistent-type-imports`) are
scoped to `**/*.{ts,tsx}` with `parserOptions.projectService`. That is slower
than syntax-only linting, so it is deliberately not applied to config files or
plain JavaScript.

A consequence worth knowing: **a `.ts` file that no `tsconfig.json` includes
will fail to lint**, with a "not found by the project service" error. If you add
a root-level config file such as `vitest.config.ts`, add it to that package's
`tsconfig.json` `include` array.
