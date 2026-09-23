# @pundit/typescript-config

Shared TypeScript compiler settings. Every package in the monorepo extends one of
these instead of defining its own compiler options.

| Preset               | Use it for                                      |
| -------------------- | ----------------------------------------------- |
| `base.json`          | Nothing directly — the other presets extend it. |
| `next.json`          | `apps/web`, `apps/cms`                          |
| `node.json`          | `apps/api`                                      |
| `react-library.json` | `packages/ui`                                   |

## Why TypeScript is pinned to 5.9

`typescript-eslint` (our lint engine) declares a peer range of `>=4.8.4 <6.1.0`.
Jumping to TypeScript 7 would silently break every lint rule that needs type
information — which is most of the rules that actually catch bugs. We upgrade
TypeScript only when the lint toolchain supports the new major.
