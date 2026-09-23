# Frontend architecture

Applies to both `apps/web` and `apps/cms`. Learn it once.

> **Reference, not onboarding.** If you are new, read
> [Day one](../start-here/00-day-one.md) and
> [Add a section to a page](../playbooks/add-a-news-section.md) first — together
> they are 16 minutes and enough to start working. Come here when you want the
> full picture or a rule you half-remember.

**Contents**

1. [Where the frontend sits](#where-the-frontend-sits)
2. [Folder structure](#folder-structure)
3. [The layers](#the-layers)
4. [The one rule](#the-one-rule)
5. [Layer by layer](#layer-by-layer)
6. [File naming inside a folder](#file-naming-inside-a-folder)
7. [Data fetching](#data-fetching)
8. [Server and client components](#server-and-client-components)
9. [Loading states](#loading-states)
10. [View models](#view-models)
11. [Static or dynamic?](#static-or-dynamic)
12. [Scaffolding](#scaffolding)

---

## Where the frontend sits

```
coding-pundit/
├── apps/
│   ├── web/          ← the public website    (you are here)
│   ├── cms/          ← the admin portal      (same architecture)
│   └── api/             the REST API
├── packages/
│   ├── ui/              design system — Button, Card, tokens
│   ├── contracts/       API request/response schemas
│   └── db/              Prisma (API only — frontends may not import it)
├── tooling/
│   ├── eslint-config/   the architecture rules live here as lint rules
│   └── typescript-config/
├── docs/
└── scripts/             pnpm new:section
```

A frontend may import `@pundit/ui` and `@pundit/contracts`. It may **not**
import `@pundit/db`, `@prisma/client`, or the other app. See
[02-monorepo.md](02-monorepo.md).

---

## Folder structure

The real tree of `apps/web`, abridged to one example per pattern. `apps/cms` is
identical in shape.

```
apps/web/
├── next.config.ts
├── eslint.config.mjs          extends @pundit/eslint-config/next
├── tsconfig.json              path alias: @/* → ./src/*
├── .env.example
├── public/
└── src/
    │
    ├── app/                            ROUTES — thin, compose sections
    │   ├── layout.tsx                  the shell every page renders inside
    │   ├── page.tsx                    /
    │   ├── globals.css
    │   ├── news/
    │   │   └── page.tsx                /news
    │   └── README.md
    │
    ├── sections/                       PAGE BANDS — grouped by page, then slot
    │   ├── home/
    │   │   ├── hero/                     simplest shape
    │   │   │   ├── HeroSection.tsx
    │   │   │   └── index.ts
    │   │   ├── upcoming-events/          + its own copy and limits
    │   │   │   ├── UpcomingEventsSection.tsx
    │   │   │   ├── UpcomingEventsSection.constants.ts
    │   │   │   └── index.ts
    │   │   └── latest-news/              + interactivity and a loading state
    │   │       ├── LatestNewsSection.tsx           server: fetch, empty, map
    │   │       ├── LatestNewsSection.view.tsx      'use client': the UI
    │   │       ├── LatestNewsSection.interface.ts  the view's own shape
    │   │       ├── LatestNewsSection.constants.ts
    │   │       ├── LatestNewsSection.skeleton.tsx
    │   │       └── index.ts
    │   ├── news/
    │   │   └── news-list/
    │   └── README.md
    │
    ├── features/                       DOMAINS — the durable part
    │   ├── events/
    │   │   ├── api/                      the ONLY place that knows the source
    │   │   │   ├── events.api.ts
    │   │   │   └── index.ts
    │   │   ├── components/               one folder per component
    │   │   │   ├── EventCard/
    │   │   │   │   ├── EventCard.tsx
    │   │   │   │   ├── EventCard.interface.ts
    │   │   │   │   └── index.ts
    │   │   │   └── index.ts
    │   │   ├── constants/                limits, locales, keys
    │   │   ├── data/                     placeholder records (Phase 1 only)
    │   │   ├── interfaces/               what an Event is
    │   │   ├── lib/                      helpers used only here
    │   │   └── index.ts                  THE PUBLIC API
    │   ├── news/                         feeds two different pages
    │   └── README.md
    │
    ├── components/                     APP-WIDE, DOMAIN-FREE
    │   ├── layout/
    │   │   ├── SiteHeader/
    │   │   │   ├── SiteHeader.tsx
    │   │   │   └── index.ts
    │   │   ├── SiteFooter/
    │   │   └── index.ts
    │   ├── index.ts
    │   └── README.md
    │
    ├── lib/                            INFRASTRUCTURE
    │   ├── api/
    │   │   ├── api-client.ts
    │   │   ├── api-client.constants.ts
    │   │   ├── api-client.interface.ts
    │   │   ├── api-request.error.ts
    │   │   └── index.ts
    │   ├── env/
    │   └── index.ts
    │
    ├── config/                         CODE-DRIVEN CONFIGURATION
    │   ├── site.config.ts
    │   ├── navigation.config.ts
    │   └── index.ts
    │
    └── types/                          APP-WIDE TYPES ONLY
        ├── navigation.types.ts
        ├── site.types.ts
        └── index.ts
```

Two things to notice:

- **Every folder has an `index.ts`.** That is what lets the rest of the code
  import `@/features/events` instead of a deep path, and what lets you
  restructure inside a folder without breaking anyone.
- **Most folders have a `README.md`.** If you are standing in a folder wondering
  what belongs there, the answer is in that folder — usually faster than coming
  back to this page.

---

## The layers

```
  ┌──────────────────────────────────────────────────────┐
  │  app/          routes. Thin. Compose sections.       │
  ├──────────────────────────────────────────────────────┤
  │  sections/     one visible band of one page          │
  ├──────────────────────────────────────────────────────┤
  │  features/     a domain: events, news, team          │
  ├──────────────────────────────────────────────────────┤
  │  components/   app-wide, domain-free components      │
  ├──────────────────────────────────────────────────────┤
  │  lib/  config/  types/     app infrastructure        │
  ├──────────────────────────────────────────────────────┤
  │  @pundit/ui    design system primitives              │
  └──────────────────────────────────────────────────────┘

            imports flow DOWNWARD only
```

---

## The one rule

**A layer may import from layers below it. Never above. Never sideways.**

| From                        | May import                                      | May not                     |
| --------------------------- | ----------------------------------------------- | --------------------------- |
| `app/`                      | sections, features, components, lib, config, ui | —                           |
| `sections/`                 | features, components, lib, config, ui           | `app/`, **other sections**  |
| `features/`                 | components, lib, config, ui, contracts          | `app/`, `sections/`         |
| `components/`               | lib, config, ui                                 | **features**, sections, app |
| `lib/`, `config/`, `types/` | ui                                              | features, sections, app     |
| `@pundit/ui`                | nothing of ours                                 | everything of ours          |

Two further rules that apply everywhere:

- **No deep feature imports.** `@/features/events`, never
  `@/features/events/api/events.api`.
- **No database.** `@pundit/db` and `@prisma/client` are rejected in both apps.

### It is enforced, not remembered

Every row is an ESLint rule in
[`tooling/eslint-config/next.js`](../../tooling/eslint-config/next.js), and each
one carries a message saying what to do instead:

```
'@/sections/home/hero' import is restricted from being used by a pattern.
Sections must not import each other. Inside your own section use relative
imports; if two sections need the same thing, it belongs in a feature or in
components/.
```

Architecture that lives only in a document drifts. This version fails CI.

If a rule blocks something genuinely correct, that is a design conversation —
open an issue. It is not a reason to add `eslint-disable`.

---

## Why one-way dependencies

The alternative is a codebase where anything may import anything. That feels
faster for about two months.

What it costs after that:

**You cannot change anything safely.** To know what breaks when you edit a
component, you must know what imports it — and the answer is "possibly
anything". So people stop changing code and start copying it instead. That is
where the four slightly-different event cards come from.

**Circular imports.** A imports B imports A. You get `undefined is not a
function` at runtime in a place where nothing looks wrong. Layering makes cycles
structurally impossible.

**Nothing is reusable.** A component that imports a section has swallowed a
page's layout decisions, so it only works on that page.

With one-way flow: the blast radius of a change is always downward and findable;
deleting a page deletes only its sections; and "where should this go?" has one
answer, not a debate.

---

## Layer by layer

### `app/` — routes

One job: turn a URL into a composition of sections.

```tsx
export default function HomePage() {
  return (
    <>
      <Suspense fallback={<LatestNewsSkeleton />}>
        <LatestNewsSection />
      </Suspense>
      <HeroSection />
      <UpcomingEventsSection />
    </>
  );
}
```

That is the whole file, and it should stay that size forever. Adding a band to a
page is a new section folder plus one line here — which is why two people can
extend the same page without touching the same lines.

Also here: `layout.tsx`, `loading.tsx`, `error.tsx`, `not-found.tsx`, and
`metadata` exports.

### `sections/` — page composition

Grouped by page, then by slot, so you can find the code for a part of the site
by looking at the site.

A section owns layout, headings, copy, and its empty state. It calls features
for data. It does **not** define widely reusable components, and it does **not**
import another section.

Three shapes, in increasing complexity — use the smallest that works:

| Shape          | Files                                           | When                                |
| -------------- | ----------------------------------------------- | ----------------------------------- |
| Plain          | `<Name>Section.tsx`, `index.ts`                 | static markup                       |
| With constants | `+ <Name>Section.constants.ts`                  | it has copy, limits, or labels      |
| With a view    | `+ .view.tsx`, `.interface.ts`, `.skeleton.tsx` | it needs data **and** interactivity |

The third shape is explained under
[Server and client components](#server-and-client-components). You are not
choosing it for style — React forces it.

### `features/` — domain modules

Features are the durable part of the frontend. Pages get redesigned; the
question "what is an event and how do we get one?" does not.

| Folder        | Holds                                                  |
| ------------- | ------------------------------------------------------ |
| `api/`        | the only place that knows where the data comes from    |
| `components/` | components that know what an Event is, one folder each |
| `constants/`  | limits, locales, keys                                  |
| `data/`       | placeholder records — **importable only by `api/`**    |
| `hooks/`      | client-side state for this domain                      |
| `interfaces/` | the domain shape                                       |
| `lib/`        | helpers used only by this feature                      |

Create folders as you need them. A feature with four files does not need seven.

**The public API rule.** Outsiders import `@/features/events`. The linter
rejects deep paths, and the feature's `index.ts` deliberately omits `data/` and
sometimes `lib/`. That is what lets you rename and restructure everything inside
the folder without breaking anyone.

### `components/` — app-wide shared

Used across the app, tied to no domain, not generic enough for the design
system: `SiteHeader`, `SiteFooter`, page shells, error boundaries.

One folder per component, same as features.

ESLint rejects `@/features/*` here. If your shared component needs to know about
events, it is not shared — it is an events component that wandered.

### `lib/`, `config/`, `types/`

Infrastructure, each in its own module folder.

**There is no `utils/` folder, deliberately.** A folder named for what code
_isn't_ becomes the place things go when nobody wants to decide, and within a
term it is 900 lines nobody can safely touch. Modules here are named for what
they do and do one thing.

`config/` holds values; their types live in `types/`. The split between what is
code-driven and what is CMS-driven is [below](#static-or-dynamic).

### `@pundit/ui`

Generic primitives with no domain knowledge. See
[`packages/ui/README.md`](../../packages/ui/README.md) for the promotion rule —
in short: build it in the feature first, promote only when a second, unrelated
place wants the same behaviour.

---

## File naming inside a folder

Every file ends in a suffix naming its one responsibility. **This codebase has
no code comments**, so the name and location are how a file explains itself.

| Suffix           | Holds                                                     |
| ---------------- | --------------------------------------------------------- |
| `*.interface.ts` | object shapes — entities, payloads, component props       |
| `*.types.ts`     | unions, aliases, types derived with `z.infer` or `typeof` |
| `*.constants.ts` | fixed values, lookup maps, class strings                  |
| `*.data.ts`      | static or placeholder records                             |
| `*.config.ts`    | configuration objects                                     |
| `*.api.ts`       | data access                                               |
| `*.view.tsx`     | the `'use client'` half of a section                      |
| `*.skeleton.tsx` | loading placeholder                                       |
| `index.ts`       | barrel — re-exports only, no logic                        |

If a file needs two suffixes, it is two files. Full rules:
[conventions/01-naming.md](../conventions/01-naming.md).

---

## Data fetching

**All reads go through a feature's `api/` module.** Components never call
`fetch`, and never call `apiFetch` directly.

```tsx
// ✅ section asks the feature
const articles = await getLatestNews(LATEST_NEWS_SECTION_LIMIT);

// ❌ section fetches for itself
const res = await fetch(`${process.env.API_BASE_URL}/api/v1/news`);
```

This boundary is why Phase 1 can ship a real site with no backend: today
`getLatestNews()` reads a local module, and in Phase 3 its body becomes an API
call. Nothing that uses it changes. → [ADR-0008](../decisions/0008-data-source-boundary.md)

---

## Server and client components

Default to **Server Components**. They render on the server, can `await` data
directly, and ship no JavaScript to the browser.

Add `'use client'` only when you need `useState`, `useEffect`, an event handler,
or a browser API.

### Why a section sometimes splits in two

Not our preference — React's constraint:

|                                 | `<Name>Section.tsx` | `<Name>Section.view.tsx` |
| ------------------------------- | ------------------- | ------------------------ |
| Runs on                         | the server          | the browser              |
| Can `await` data                | ✅                  | ❌                       |
| Can use `useState`, `onClick`   | ❌                  | ✅                       |
| Ships JavaScript to the visitor | no                  | yes                      |

A component that awaits data cannot use `useState`. So when a section needs
both, it must be two components: the server half fetches, handles the empty
state, and maps; the client half takes props and renders.

**No interactivity? One file.** `upcoming-events/` is the example.

Keep the `'use client'` file as small as the interactive part. Everything inside
a client component becomes client code, and a public site that ships its whole
page as JavaScript is slow on exactly the phones our audience uses.

---

## Loading states

A section that fetches exports a skeleton beside it; the page wraps it:

```tsx
<Suspense fallback={<LatestNewsSkeleton />}>
  <LatestNewsSection />
</Suspense>
```

The rest of the page renders immediately instead of waiting on the slowest
section. Make the skeleton the same height as the real content, or the page
jumps when data arrives — which is jarring and hurts search ranking.

---

## View models

The server half maps the domain object into a shape built for that one view:

```
NewsArticle { id, slug, headline, summary, publishedAt }
        ↓   (in LatestNewsSection.tsx)
NewsTickerItem { id, headline, publishedLabel }
```

The strip shows a headline and a short date, so those are its only props. Three
things this buys:

- the view cannot accidentally depend on a field it should not show;
- date formatting happens once, in the mapping, not inside JSX;
- when the API renames a field, one mapping changes instead of every component.

This is the habit that keeps UI stable while the backend moves underneath it.

---

## Static or dynamic?

| Content                               | Where                                | Why                                          |
| ------------------------------------- | ------------------------------------ | -------------------------------------------- |
| Events, news, team, projects, gallery | CMS/database                         | Changes weekly; must not need a developer    |
| Navigation structure                  | Code (`config/navigation.config.ts`) | Must match real routes; a typo is a 404      |
| Club name, contact, social links      | Code (`config/site.config.ts`)       | Changes rarely; needed at build time for SEO |
| Layout, design tokens, components     | Code                                 | It is the software, not content              |

The test: **would a wrong value break the site, or just read badly?** Break the
site → code, where review and CI catch it. Read badly → CMS, where whoever
noticed can fix it in a minute.

`NavItem.href` is typed as Next's `Route`, so a menu entry pointing at a page
nobody built fails the build instead of shipping a 404.

---

## Scaffolding

Never start from an empty folder:

```bash
pnpm new:section home latest-news           # plain section
pnpm new:section home latest-news --client  # + view, interface
pnpm new:section dashboard stats --app cms  # in the CMS
```

It creates the folder with the right file names and a working skeleton of each,
so the shape is correct before you write a line.

---

## Related

- [04-sections-and-features.md](04-sections-and-features.md) — the distinction, in depth
- [Add a section to a page](../playbooks/add-a-news-section.md) — the whole thing built once
- [Where does this code go?](../playbooks/where-does-this-code-go.md)
- [conventions/01-naming.md](../conventions/01-naming.md)
- [conventions/03-imports-and-exports.md](../conventions/03-imports-and-exports.md)
