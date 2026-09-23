# `sections/` — page composition blocks

A section is **one visible band of one page**: the homepage hero, the about
page's timeline, the events page's filter bar.

```
sections/
  home/
    hero/
      HeroSection.tsx
      index.ts
    upcoming-events/                        a plain server section
      UpcomingEventsSection.tsx
      UpcomingEventsSection.constants.ts
      index.ts
    latest-news/                            one that needs interactivity
      LatestNewsSection.tsx                 server: fetch, empty state, map
      LatestNewsSection.view.tsx            'use client': the interactive UI
      LatestNewsSection.interface.ts        the shape the view needs
      LatestNewsSection.constants.ts
      LatestNewsSection.skeleton.tsx        loading placeholder
      index.ts
```

Group by page, then by slot. The folder name mirrors where it appears, so you
can find the code for a part of the site by looking at the site.

Start with `pnpm new:section <page> <slot>` — it creates the folder with the
right names. Add `--client` when the section needs interactivity.

## Do I need a `.view.tsx`?

Only when the section needs **both** data and interactivity. That is React's
rule, not ours: a `'use client'` component cannot `await`, and a component that
awaits cannot use `useState`.

|                                 | `<Name>Section.tsx` | `<Name>Section.view.tsx` |
| ------------------------------- | ------------------- | ------------------------ |
| Runs on                         | the server          | the browser              |
| Can `await` data                | ✅                  | ❌                       |
| Can use `useState`, `onClick`   | ❌                  | ✅                       |
| Ships JavaScript to the visitor | no                  | yes                      |

**No interactivity? One file.** `upcoming-events/` is the example. Only split
when React forces you to, and keep the client file as small as the interactive
part — everything inside it becomes browser code.

## Give the view its own shape

The server half maps the domain object into a small view model:

```ts
NewsArticle  →  NewsTickerItem { id, headline, publishedLabel }
```

The strip shows a headline and a date, so that is all its props carry. Formatting
happens once, in the mapping, not inside JSX — and when the API renames a field,
only the mapping changes.

## A section may

- own layout, spacing, headings, and copy for its slot
- keep its own copy and limits in `<Name>.constants.ts` beside it
- call a feature's public functions to get data
- compose `@pundit/ui` primitives and feature components
- keep private sub-components next to it, imported **relatively**

## A section may not

- **import another section.** The linter blocks it. If two sections need the
  same thing, it is a feature component or a shared component — not a borrowed
  sibling.
- **import from `app/`.** A section must not know which route renders it. If it
  needs route data, take it as a prop.
- **define widely reusable components.** A component used by three sections
  belongs in the owning feature or in `components/`.

## Constants, not literals

There are no code comments in this codebase, so a bare `3` or a heading string
inline is unexplained. Name it:

```ts
export const UPCOMING_EVENTS_SECTION_LIMIT = 3;
export const UPCOMING_EVENTS_SECTION_HEADING = 'Upcoming events';
```

These are this section's decisions — how many to show, what to call it — so they
live with the section, not with the feature. The feature decides what an event
_is_; the section decides what this page wants.

## Is this a section or a feature?

> A section answers _"what does this part of this page look like?"_
> A feature answers _"what is an event, and how do we get one?"_

If deleting the page would make the code pointless, it is a section. If the code
would still be useful on another page, it is a feature.
