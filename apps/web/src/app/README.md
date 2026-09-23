# `app/` — routes

Next.js App Router. **One job: turn a URL into a composition of sections.**

## What goes here

- `page.tsx`, `layout.tsx`, `loading.tsx`, `error.tsx`, `not-found.tsx`
- Route-level `metadata` exports
- Route groups like `(marketing)/` for shared layouts

## What does NOT go here

| Temptation                     | Where it belongs                 |
| ------------------------------ | -------------------------------- |
| 200 lines of JSX in `page.tsx` | split into `sections/<page>/...` |
| A reusable component           | `features/` or `components/`     |
| A `fetch` call                 | the feature's `api/` folder      |
| Business rules                 | a feature                        |

## Adding a page

```
src/app/events/page.tsx           ->  /events
src/app/events/[slug]/page.tsx    ->  /events/the-slug
```

A page should read roughly like this, and stay that short:

```tsx
export default function EventsPage() {
  return (
    <>
      <EventsHeroSection />
      <EventsListSection />
    </>
  );
}
```

Then add the route to `src/config/navigation.config.ts` so it appears in the
menu. `NavItem.href` is typed as Next's `Route`, so a wrong path fails the build
rather than shipping a 404.
