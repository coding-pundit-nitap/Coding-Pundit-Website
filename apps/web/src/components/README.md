# `components/` — app-wide shared components

Components used across this app that are **not** tied to any one domain and
**not** generic enough for the design system.

```
components/
  layout/
    ContentColumn/      the centred, padded column every band sits in
    PageHeader/         the top band of an inner page
    SiteFooter/
    SiteHeader/         'use client' — mobile menu and active link
    SiteLogo/
    index.ts
  section/
    SectionHeader/      eyebrow, title, description for a band
    index.ts
  index.ts
```

## One folder per component

Each component gets its own folder, holding the component and whatever belongs
only to it:

```
ComponentName/
  ComponentName.tsx              markup and behaviour
  ComponentName.interface.ts     props
  ComponentName.constants.ts     class maps, defaults, copy
  index.ts                       the public surface
```

Create the support files only when there is something to put in them. A
component with three props and no class map is just `ComponentName.tsx` and
`index.ts`.

The folder is what makes a component movable: promoting it to `@pundit/ui` later
is `git mv` of one directory, not hunting for the four files that belong to it.

## The three-way test

| Question                                               | Answer → home                   |
| ------------------------------------------------------ | ------------------------------- |
| Does it know what an Event/Member/Project is?          | `features/<domain>/components/` |
| Is it generic, domain-free, and wanted by the CMS too? | `packages/ui`                   |
| Otherwise — site-wide, but specific to this site       | **here**                        |

## Rules

- No domain imports. ESLint rejects `@/features/*` and `@/sections/*` from this
  folder. If your component needs to know about events, it is not shared code —
  it is an events component that has wandered.
- No data fetching.
- Prefer props over context.
