# Sections and features

The distinction you will use most often, and the one most worth getting right.

## In one line

> A **section** answers _"what does this part of this page look like?"_
> A **feature** answers _"what is an event, and how do we get one?"_

## The test

**If this page were deleted tomorrow, would the code still be useful?**

- No → **section**. It exists to serve this page.
- Yes → **feature**. It is about the domain, not the page.

## A worked example

The homepage shows three upcoming events. That is two pieces of code, not one.

### The feature: `features/events/`

Owns the domain.

```
features/events/
  api/events.api.ts               getUpcomingEvents(), getEventBySlug()
  components/EventCard/           displays an event
  constants/event.constants.ts    limits, locale, time zone
  data/events.data.ts             placeholder records (Phase 1 only)
  interfaces/event.interface.ts   what an Event is
  lib/format-event-date.ts
  lib/is-upcoming-event.ts
  index.ts
```

Reused by: the homepage, the events listing page, the event detail page, the CMS
preview, and a future newsletter job. None of them inherits the homepage's
layout along with it.

### The section: `sections/home/upcoming-events/`

Owns the homepage's presentation of that domain.

```tsx
export async function UpcomingEventsSection() {
  const events = await getUpcomingEvents(3);

  return (
    <section className="px-6 py-16">
      <h2>Upcoming events</h2>
      {events.length === 0 ? (
        <p>Nothing scheduled right now.</p>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {events.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      )}
    </section>
  );
}
```

It decides _three_ events, the heading, the grid, and the empty state. It does
not decide what an event is or where it comes from.

Redesign the homepage and this file changes or disappears. `features/events/` is
untouched. **That is the split working.**

## What happens without the split

Say you skip it and put everything in the section. Then the events page needs a
list too.

- **Copy it**, and now there are two `EventCard`s. A design tweak lands on one.
  Six months later nobody remembers there are two.
- **Import the homepage section from the events page**, and the events page
  inherits the homepage's padding, heading, and "three items" limit. Prop by
  prop, that section grows `showHeading`, `limit`, `variant`, `compact`, until it
  is a configuration language for two layouts that were never the same.

Both roads end in the same place. The split avoids the fork.

## Where does a component go?

```
Does it know what an Event / Member / Project is?
│
├─ YES ─▶ Is it used on more than one page, or likely to be?
│         ├─ YES ─▶ features/<domain>/components/
│         └─ NO  ─▶ still features/<domain>/components/
│                   (domain components belong to their domain regardless)
│
└─ NO  ─▶ Is it generic enough that the CMS would want it too?
          ├─ YES ─▶ packages/ui/src/components/
          └─ NO  ─▶ components/   (app-wide but site-specific)
```

If a component is only ever used inside one section and is purely layout — a
private sub-block of that band — keep it in the section folder and import it
relatively. Not everything needs to be promoted.

## Where does logic go?

| Logic                                       | Home                              |
| ------------------------------------------- | --------------------------------- |
| Fetching events                             | `features/events/api/`            |
| Formatting an event date                    | `features/events/lib/`            |
| Deciding a grid is 3 columns on desktop     | the section                       |
| Deciding "upcoming" means `startsAt >= now` | `features/events/api/`            |
| Deciding the homepage shows 3               | the section (it passes the limit) |

The pattern: **the feature knows what is true about the domain; the section
knows what this page wants.** "An event is upcoming if it has not happened yet"
is true everywhere. "Show three" is a homepage opinion.

## Common mistakes

**A section importing another section.** Blocked by the linter. If two sections
need the same thing, it belongs in a feature or in `components/`.

**A feature component that fetches its own data.** `EventCard` takes an `event`
prop. If it fetched its own, a list of ten would make ten requests, it could not
be used where the data is already loaded, and testing it would need a mock
server.

**A `sections/shared/` folder.** This is a `components/` folder wearing a
disguise, and it will collect exactly the same junk. Put it in `components/` or
in the feature that owns it.

**A feature created before there is a domain.** `features/homepage/` is not a
domain — the homepage is a page. Sections cover it.

## Related

- [03-frontend-architecture.md](03-frontend-architecture.md)
- [playbooks/add-a-section.md](../playbooks/add-a-section.md)
- [playbooks/add-a-feature.md](../playbooks/add-a-feature.md)
