# Naming

Consistent naming means you can guess where something is and what it does.
Inconsistent naming means grepping.

In this codebase naming carries more weight than usual: **we do not use code
comments**, so a file's name and location are how it explains itself. A file
called `event.interface.ts` needs no header telling you what is inside.

## File suffixes

Every file ends in a suffix naming its **one** responsibility. If a file needs
two suffixes, it is two files.

| Suffix                       | Holds                                                               | Example                   |
| ---------------------------- | ------------------------------------------------------------------- | ------------------------- |
| `*.interface.ts`             | `interface` declarations — object shapes, entities, component props | `event.interface.ts`      |
| `*.types.ts`                 | type aliases, unions, and types inferred from schemas               | `user.types.ts`           |
| `*.schema.ts`                | Zod schemas                                                         | `auth.schema.ts`          |
| `*.dto.ts`                   | request/input types inferred from a schema                          | `role.dto.ts`             |
| `*.constants.ts`             | fixed values, lookup maps, class strings                            | `permission.constants.ts` |
| `*.data.ts`                  | static or placeholder data records                                  | `events.data.ts`          |
| `*.config.ts`                | configuration objects                                               | `site.config.ts`          |
| `*.api.ts`                   | frontend data access                                                | `events.api.ts`           |
| `*.controller.ts`            | backend HTTP surface                                                | `health.controller.ts`    |
| `*.service.ts`               | backend business rules                                              | `health.service.ts`       |
| `*.repository.ts`            | backend database access                                             | `events.repository.ts`    |
| `*.plugin.ts`                | Fastify plugins                                                     | `error-handler.plugin.ts` |
| `*.error.ts` / `*.errors.ts` | error classes                                                       | `app.error.ts`            |
| `*.test.ts`                  | tests, next to what they test                                       | `auth.schema.test.ts`     |
| `index.ts`                   | barrel — re-exports only, no logic                                  |                           |

### Interface or type?

- **`*.interface.ts`** — you are describing the shape of an object: an entity, a
  payload, component props. Anything you would write with the `interface`
  keyword.
- **`*.types.ts`** — you are declaring a union, an alias, or a type derived from
  something else (`z.infer`, `typeof`, `keyof`).

When both would work, prefer the interface file. Object shapes are the common
case, and interfaces give better error messages and can be extended.

### DTO or interface?

A **DTO** is data crossing the wire _into_ the system: a request body, a query
string. It is always inferred from the schema that validates it, never written
by hand — if the two were written separately they would drift, and the type
would start describing something the validator does not accept.

## Files

| Kind                   | Convention                                        | Example                  |
| ---------------------- | ------------------------------------------------- | ------------------------ |
| React component        | `PascalCase.tsx`, matching the exported component | `EventCard.tsx`          |
| Component support file | `PascalCase.<suffix>.ts`                          | `EventCard.interface.ts` |
| Hook                   | `camelCase.ts` starting with `use`                | `useCurrentUser.ts`      |
| Everything else        | `kebab-case.<suffix>.ts`                          | `format-event-date.ts`   |
| Docs                   | `kebab-case.md`                                   | `add-a-section.md`       |

**One component per file, named the same as the file.** `EventCard.tsx` exports
`EventCard`.

## Folders

`kebab-case`, except component module folders, which are `PascalCase` and match
the component they contain.

```
features/events/                  domain — kebab-case, plural
features/events/components/EventCard/   component module — PascalCase
sections/home/upcoming-events/    page, then slot
modules/audit-logs/               backend domain
```

## Components

PascalCase. Say what it _is_.

```
✅ EventCard, SiteHeader, MemberApprovalTable, EmptyState
❌ Card2, NewButton, Wrapper, Container, Thing
```

Sections end in `Section`: `HeroSection`, `UpcomingEventsSection`. That one
suffix tells a reader the layer without opening the file.

Avoid `Wrapper`, `Container`, `Helper`, `Manager` — they describe a shape, not a
purpose, and anything can be wrapped.

## Variables and functions

`camelCase`. Functions are verb phrases; values are noun phrases.

```ts
✅ const upcomingEvents = ...
✅ function getUpcomingEvents() {}
✅ const isPublished = event.status === 'PUBLISHED';

❌ const data = ...          // what data?
❌ const temp = ...
❌ function handle() {}      // handle what?
```

Booleans read as a question: `isPublished`, `hasPermission`, `canEdit`.

**Do not abbreviate** unless the abbreviation is more common than the word.
`id`, `url`, `api` are fine. `evt`, `usr`, `cfg`, `btn` are not.

Because there are no comments, a name is the only explanation a reader gets.
`UPCOMING_EVENTS_SECTION_LIMIT` is worth the characters; `LIMIT` is not.

## Constants

`SCREAMING_SNAKE_CASE`, in a `*.constants.ts` file.

```ts
export const MAX_PAGE_SIZE = 100;
export const DEFAULT_PAGE_SIZE = 20;
```

For a fixed set of values, use a `const` object plus a derived union — never a
TypeScript `enum`. See
[02-typescript-and-code-style.md](02-typescript-and-code-style.md).

```ts
export const ACCOUNT_STATUS = {
  PENDING: 'PENDING',
  ACTIVE: 'ACTIVE',
} as const;

export type AccountStatus = (typeof ACCOUNT_STATUS)[keyof typeof ACCOUNT_STATUS];
```

The object lives in `*.constants.ts`; the derived type lives in `*.types.ts`.

## Types and interfaces

PascalCase, no `I` prefix, no `Type` suffix.

```ts
✅ interface EventCardProps {}
✅ type AccountStatus = ...
❌ interface IEvent {}
❌ type EventType = ...
```

Component props are `<ComponentName>Props`, in `<ComponentName>.interface.ts`.

## Packages, branches, commits

- Packages: `@pundit/<kebab-case>`
- Branches: `<type>/<issue>-<description>` → `feat/42-homepage-hero`
- Commits: `<type>(<scope>): <subject>` → `feat(web): add hero section`

Full rules in [04-git-workflow.md](04-git-workflow.md).

## Database and API

Prisma models are singular PascalCase; tables are plural snake_case via `@@map`.
API URLs are plural kebab-case nouns; JSON fields are camelCase. See
[architecture/07-database.md](../architecture/07-database.md) and
[architecture/09-api-conventions.md](../architecture/09-api-conventions.md).

## If you cannot name it

A file you cannot name with one suffix is doing more than one thing. That is
worth noticing: the naming difficulty is the design problem showing itself
early, and splitting it is easier now than later.
