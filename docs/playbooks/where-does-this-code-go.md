# Where does this code go?

The question you will ask most often. Bookmark this page.

> **First time?** [Add a section to a page](add-a-news-section.md) answers this
> for the most common task by building one end to end. Come back here for the
> cases it does not cover.

---

## The decision tree

```
I am writing...
│
├─ A new URL / page
│    └─▶ apps/web/src/app/<route>/page.tsx
│        + a section per visible block
│        + add it to src/config/navigation.config.ts
│
├─ A visible block of one specific page
│    └─▶ apps/web/src/sections/<page>/<slot>/
│
├─ A component
│    │
│    ├─ Does it know what an Event / Member / Project is?
│    │    └─ YES ─▶ apps/web/src/features/<domain>/components/
│    │
│    ├─ Is it generic, domain-free, and wanted by the CMS too?
│    │    └─ YES ─▶ packages/ui/src/components/
│    │
│    └─ Site-wide but specific to this site (header, footer, shell)?
│         └─▶ apps/web/src/components/
│
├─ Data fetching
│    └─▶ apps/web/src/features/<domain>/api/
│        (never in a component — always through the feature)
│
├─ A helper function
│    │
│    ├─ Used by one feature only?    ─▶ features/<domain>/lib/
│    ├─ Used across the app, no domain meaning? ─▶ src/lib/<what-it-does>.ts
│    └─ Used by both apps?           ─▶ packages/ui or a new package
│
├─ A type
│    │
│    ├─ Describes an API request or response? ─▶ packages/contracts/src/<domain>/
│    ├─ A domain concept?                     ─▶ features/<domain>/types.ts
│    └─ Component props?                      ─▶ next to the component
│
├─ An API endpoint
│    └─▶ apps/api/src/modules/<domain>/
│        schemas first, in packages/contracts/
│
├─ A database table
│    └─▶ packages/db/prisma/schema.prisma  (discuss in an issue first)
│
└─ An admin screen
     └─▶ apps/cms/src/features/<domain>/
```

---

## The three questions that resolve almost everything

### 1. Does it know about a domain?

Does the code mention events, members, projects, announcements?

**Yes** → it belongs to that domain. `features/<domain>/` in the frontend,
`modules/<domain>/` in the API. Not in a shared folder, however generic it
looks.

**No** → it is infrastructure or presentation. `lib/`, `components/`, or
`@pundit/ui`.

### 2. Is it tied to one page?

**Yes** → a section. It lives and dies with that page.

**No** → a feature or a shared component.

> If this page were deleted tomorrow, would the code still be useful?
> No → section. Yes → feature.

### 3. Do two _unrelated_ places genuinely need it?

**Not yet** → keep it where it is used. Local is free.

**Yes, and they want the same behaviour** → promote it: to a feature, to
`components/`, or to a package.

**Yes, but they want slightly different behaviour** → **do not merge them.**
They are two things that look alike today. Merging produces a component with a
prop for every difference, which is harder to maintain than two honest files.

---

## Worked examples

**"A card showing an event on the homepage"**
Knows about events → `features/events/components/EventCard/`. The homepage's
_arrangement_ of those cards is `sections/home/upcoming-events/`.

**"A function to format a date as '12 Oct, 3:30 PM'"**
If only events use it → `features/events/lib/format-event-date.ts`, with the
locale and time zone in `features/events/constants/event.constants.ts`. When the
team page needs the identical format, move it to `src/lib/`. Not before.

**"A button with our brand styling"**
Generic, domain-free, both apps want it → `packages/ui/src/components/Button/`.

**"The homepage hero"**
One band of one page → `sections/home/hero/`.

**"The code that fetches events from the API"**
→ `features/events/api/events.api.ts`. Never in a component.

**"A loading spinner"**
Generic → `packages/ui`.

**"An empty state saying 'No events scheduled'"**
The _wording_ is about events, the _component_ is not. Build a generic
`<EmptyState>` in `@pundit/ui` that takes a message, and pass the events wording
from the section.

**"A hook that reads the signed-in user"**
CMS, auth domain → `apps/cms/src/features/auth/hooks/useCurrentUser.ts`.

**"A constant for the maximum page size"**
It is part of the API contract →
`packages/contracts/src/common/constants/pagination.constants.ts`.

**"A hard-coded list of events to show until the API exists"**
Data, not logic → `features/events/data/events.data.ts`. Only the feature's
`api/` module may read it, so deleting it in Phase 3 touches one file.

**"The heading text and item limit for one homepage band"**
Decisions owned by that section → `UpcomingEventsSection.constants.ts`, beside
the section. Naming them is what replaces a comment explaining the number.

---

## When you genuinely cannot decide

1. **Put it where it is used**, in the most specific place that works.
2. Say in your PR that you were unsure. A reviewer with more context will say.
3. Move it later if needed — moving code down one layer is a five-minute change.

**Do not** create a new top-level folder to sidestep the decision. `shared/`,
`common/`, `misc/`, `helpers/`, `utils/` are all the same folder wearing
different names, and each one becomes the place code goes to be forgotten.

**Do not** put it in the most general place "to be safe". Premature promotion is
the more expensive mistake: local code is easy to move, but shared code has
callers, and every future change to it has to satisfy all of them.

---

## Before you write it: check it does not exist

```bash
grep -ri "eventcard" apps/ packages/ --include="*.tsx"
grep -ri "formatdate" apps/ packages/ --include="*.ts"
```

File suffixes make this easier than it looks. Looking for a constant? Search
`*.constants.ts`. A request shape? `*.schema.ts`. The name tells you where.

Duplicating something that already exists is the most common way a codebase like
this decays, and it is almost always accidental. Thirty seconds of grep.
