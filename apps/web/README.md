# @pundit/web — public website

The site students, visitors, recruiters, and faculty see.

```bash
cp .env.example .env.local
pnpm --filter @pundit/web dev     # http://localhost:3000
```

## Layout

```
src/
  app/         routes — thin, compose sections        (see app/README.md)
  sections/    page composition blocks                (see sections/README.md)
  features/    domain modules: events, team, ...      (see features/README.md)
  components/  app-wide shared components             (see components/README.md)
  lib/         api client, env                        (see lib/README.md)
  config/      site config, navigation                (see config/README.md)
  types/       app-wide types                         (see types/README.md)
```

Inside each of those, one folder per kind of file, named by suffix
(`*.interface.ts`, `*.constants.ts`, `*.data.ts`, `*.api.ts`). **This codebase
has no code comments** — the path and the suffix are how a file explains itself.
See [docs/conventions/01-naming.md](../../docs/conventions/01-naming.md).

Each folder has a README explaining what belongs in it. Read the one for the
folder you are about to touch — that is faster than reading the whole
architecture doc, and it is the same guidance.

## Start by reading the reference implementation

The homepage is a worked example of the whole architecture, and it is short:

1. `app/page.tsx` — a route that composes two sections and nothing else
2. `sections/home/upcoming-events/` — a section that arranges, but does not fetch,
   with its copy and limit named in `UpcomingEventsSection.constants.ts`
3. `features/events/` — the domain module that owns what an event is, split into
   `api/`, `components/`, `constants/`, `data/`, `interfaces/`, `lib/`

Copy that shape. If your code looks different, there is probably a reason it
should not.

## Where data comes from (and why it will not hurt later)

Phase 1 renders from local content modules; Phase 3 moves to the API. Components
never learn which, because every read goes through a feature's `api/` functions.
Switching source is a change to those functions only — see ADR-0008.
