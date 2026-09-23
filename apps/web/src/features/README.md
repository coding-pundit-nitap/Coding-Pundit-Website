# `features/` — domain modules

A feature is one area of the club's world: events, announcements, team,
projects, gallery. It owns everything about that domain.

```
features/events/
  api/          data access — the ONLY place that knows where events come from
  components/   one folder per component
    EventCard/
      EventCard.tsx
      EventCard.interface.ts
      index.ts
  constants/    fixed values: limits, locales, keys
  data/         static or placeholder records
  hooks/        client-side state for this domain (only when needed)
  interfaces/   what an Event is
  lib/          helpers used only by this feature
  index.ts      THE PUBLIC API — the only thing outsiders may import
```

Create folders as you need them. A feature with four files does not need seven
empty folders.

Two real ones to copy from: `events/` (has a domain component) and `news/`
(feeds two different pages). [Add a section to a page](../../../../docs/playbooks/add-a-news-section.md)
builds `news/` from nothing, file by file.

## One folder per kind of thing

Each folder holds one kind of file, named by its suffix
(`*.interface.ts`, `*.constants.ts`, `*.data.ts`, `*.api.ts`). This codebase has
no code comments, so the path and the suffix are how a file explains itself —
see [docs/conventions/01-naming.md](../../../../docs/conventions/01-naming.md).

The practical payoff: when you need the event time zone, you know it is in
`constants/`, not buried three levels inside a component.

## The public API rule

Outside code imports `@/features/events`. Never
`@/features/events/api/events.api`.

ESLint rejects the deep path. This is not bureaucracy: it means you can rename,
split, or restructure anything inside your feature folder without breaking other
people's code, as long as `index.ts` keeps its promises.

## `data/` is separate for a reason

Placeholder records live in `data/*.data.ts`, and **only the `api/` module may
read them**. When the API arrives in Phase 3, you delete that one file and
change the body of the `api/` functions. Nothing else moves.

If placeholder data is imported straight into a component, "make the site
dynamic" becomes a change to every component at once.

## A feature may not

- import from `sections/` or `app/` — dependencies point downward only
- import `@pundit/db` or `@prisma/client` — the frontend talks to the API

## Importing another feature

Allowed through its `index.ts`, but treat it as a signal. Two features reaching
into each other constantly usually means there is a third concept neither of
them has named yet. Mention it in your PR.
