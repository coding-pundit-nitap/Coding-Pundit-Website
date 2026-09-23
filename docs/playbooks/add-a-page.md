# Playbook: add a page

Adding `/events` to the public website.

## 1. Plan the sections

Sketch the page as horizontal bands. Each becomes a section.

```
/events
├── hero          title and intro
├── upcoming      the list of upcoming events
└── past          an archive
```

Doing this first keeps the page file short and lets two people build two bands
without touching the same lines.

## 2. Create the sections

Follow [add-a-section.md](add-a-section.md) for each.

```
apps/web/src/sections/events/
  hero/
    EventsHeroSection.tsx
    index.ts
  upcoming/
    UpcomingSection.tsx
    index.ts
  past/
    PastEventsSection.tsx
    index.ts
```

## 3. Create the route

```
apps/web/src/app/events/page.tsx    →  /events
```

```tsx
import type { Metadata } from 'next';

import { EventsHeroSection } from '@/sections/events/hero';
import { PastEventsSection } from '@/sections/events/past';
import { UpcomingSection } from '@/sections/events/upcoming';

export const metadata: Metadata = {
  title: 'Events',
  description: 'Workshops, contests, and talks hosted by Coding Pundit.',
};

export default function EventsPage() {
  return (
    <>
      <EventsHeroSection />
      <UpcomingSection />
      <PastEventsSection />
    </>
  );
}
```

That is the whole file, and it should stay that size.

**`metadata`**: `title` is just the page name — the root layout adds
`· Coding Pundit`. The description is what appears in search results, so write
it for a person deciding whether to click.

## 4. Add it to the navigation

```ts
// apps/web/src/config/navigation.config.ts
export const primaryNav: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Events', href: '/events' },
];
```

A page nobody can navigate to is a page nobody finds. `Route` typing means a
wrong href fails the build rather than becoming a 404.

## 5. Dynamic routes

```
app/events/[slug]/page.tsx    →  /events/intro-to-open-source
```

```tsx
interface EventPageProps {
  params: Promise<{ slug: string }>;
}

export default async function EventPage({ params }: EventPageProps) {
  const { slug } = await params;
  const event = await getEventBySlug(slug);

  if (!event) notFound();

  return <EventDetailSection event={event} />;
}
```

**Handle the missing case.** A slug in a URL is user input — someone will edit
it, and a stale link from last year will point at a deleted event. `notFound()`
renders the 404 page; without it you get a crash.

## 6. Loading and error states

Next.js picks these up automatically for the route:

```
app/events/loading.tsx      shown while the page's data resolves
app/events/error.tsx        shown if it throws
```

Worth adding for any page that fetches. A blank screen during a slow campus
connection reads as "broken".

## Checklist

- [ ] Route file only composes sections
- [ ] Each visible band is its own section
- [ ] `metadata` has a title and a real description
- [ ] Added to `config/navigation.config.ts` if it belongs in the menu
- [ ] Dynamic routes handle "not found"
- [ ] Works at 360px width
- [ ] Keyboard-navigable
- [ ] `pnpm lint && pnpm typecheck` pass
