# TypeScript and code style

Formatting is Prettier's job and is not worth a code review comment. This page
is about the decisions Prettier cannot make.

## TypeScript

### `strict` is on, and stays on

Including `noUncheckedIndexedAccess`, which makes `array[0]` typed as
`T | undefined`. That is annoying for about a week and then it has caught its
first real crash.

### Never `any`

`any` switches off the tool we are paying the compile time for. It is an ESLint
error.

When you genuinely do not know a shape, use `unknown` and narrow it:

```ts
// ❌
function handle(data: any) {
  return data.user.name; // crashes at runtime, compiles fine
}

// ✅
function handle(data: unknown) {
  const parsed = userSchema.parse(data);
  return parsed.name;
}
```

### Never `as` to force a type

```ts
// ❌ a lie told to the compiler — nothing is checked at runtime
const body = request.body as CreateEventInput;

// ✅ actually verified
const body = createEventSchema.parse(request.body);
```

`as` is acceptable for `as const`, and occasionally for narrowing you have
genuinely proved. It is never acceptable on external input.

### No `enum`

Use a `const` object plus a derived union:

```ts
export const ACCOUNT_STATUS = {
  PENDING: 'PENDING',
  ACTIVE: 'ACTIVE',
} as const;

export type AccountStatus = (typeof ACCOUNT_STATUS)[keyof typeof ACCOUNT_STATUS];
```

Three reasons: TypeScript `enum` generates runtime code that cannot be
tree-shaken; numeric enums accept any number, silently; and the values of a
const object are plain strings, which is what actually crosses the wire and
lands in the database.

### Let types be inferred

```ts
// ❌ noise
const events: Event[] = await getUpcomingEvents();

// ✅
const events = await getUpcomingEvents();
```

Annotate **function parameters and return types** — those are the contract, and
an explicit return type catches the moment a function starts returning something
else. Let everything inside be inferred.

### Derive, do not duplicate

```ts
// ❌ two definitions that will drift
interface Event {
  id: string;
  title: string;
}
const eventSchema = z.object({ id: z.string(), title: z.string() });

// ✅ one definition
const eventSchema = z.object({ id: z.uuid(), title: z.string() });
type Event = z.infer<typeof eventSchema>;
```

## Functions

### Small, and named for what they do

If you need a comment to explain what a block does, that block wants to be a
function with that comment as its name.

### Early returns over nesting

```ts
// ❌
function publish(event, user) {
  if (user) {
    if (can(user, 'content:publish')) {
      if (event.status === 'DRAFT') {
        return doPublish(event);
      }
    }
  }
}

// ✅
function publish(event, user) {
  if (!user) throw new UnauthenticatedError();
  if (!can(user, 'content:publish')) throw new ForbiddenError();
  if (event.status !== 'DRAFT') throw new ConflictError('Event is already published');

  return doPublish(event);
}
```

The second version puts every precondition at the top, in a readable list. Each
one also gives the caller a real reason instead of `undefined`.

### Options object past three parameters

```ts
// ❌ every call site is a puzzle
createEvent(title, description, date, location, true, false);

// ✅
createEvent({ title, description, date, location, isPublished: true, isFeatured: false });
```

## React components

### Props

Destructure in the signature, with defaults:

```ts
export function Button({ variant = 'primary', size = 'md', ...props }: ButtonProps) {}
```

Export the props interface as `<ComponentName>Props` so consumers can extend it.

### Keep components small

A component past ~150 lines is usually several components. Split by
responsibility, not by line count — arbitrary splitting produces
`EventCardPart2`, which is worse.

### Data down, events up

Components receive data as props and report back through callbacks. A component
that fetches its own data cannot be reused where the data is already loaded, and
cannot be tested without a mock server.

### Keys must be stable

`key={event.id}`, never `key={index}`. Index keys make React reuse the wrong DOM
node when a list reorders, which shows up as input values jumping between rows —
a bug that looks like magic and takes an afternoon to find.

### Conditional rendering

```tsx
// ❌ renders a literal "0" when the array is empty
{
  events.length && <EventList events={events} />;
}

// ✅
{
  events.length > 0 && <EventList events={events} />;
}
```

## Error handling

### Fail loudly, at the edge

Validate input where it enters the system. After that, trust your types.

### Never swallow an error

```ts
// ❌ the failure is now invisible
try {
  await doThing();
} catch {}

// ✅
try {
  await doThing();
} catch (error) {
  request.log.error({ err: error }, 'Failed to do thing');
  throw new AppError(500, 'INTERNAL_ERROR', 'Could not complete that action');
}
```

### Error messages are for the person reading them

```
❌ "Error: ECONNREFUSED 127.0.0.1:5432"
✅ "We could not load events right now. Please try again in a moment."
```

The technical detail goes to the log, with the request id.

## Comments

**This codebase has no code comments.** Not as a style preference — as a design
constraint that forces the structure to do the explaining.

A comment is a note that the code was not clear enough. Comments also rot: they
are not typechecked, not tested, and not updated when the code beside them
changes, so an old comment actively misleads the next reader. In a team that
turns over every year, a confidently wrong comment costs more than no comment.

### What replaces them

| You wanted to write                           | Do this instead                                         |
| --------------------------------------------- | ------------------------------------------------------- |
| `// the max page size is 100`                 | `export const MAX_PAGE_SIZE = 100;` in `*.constants.ts` |
| `// this array is placeholder data`           | put it in `*.data.ts`                                   |
| `// these are the request fields`             | a `*.schema.ts` and a `*.dto.ts`                        |
| `// loop through events and keep future ones` | `events.filter(isUpcomingEvent)`                        |
| `// don't import the db here`                 | a lint rule with a message (`tooling/eslint-config`)    |
| `// we chose sessions because...`             | an ADR in `docs/decisions/`                             |
| `// what belongs in this folder`              | the folder's `README.md`                                |

Named constants, named functions, and named files are checked by the compiler
and exercised by tests. A comment is not. Push the explanation into something
the toolchain can keep honest.

### Magic values

The flip side of no comments: a bare literal is now unexplained. Extract it.

```ts
// ❌ why 3? why 'Asia/Kolkata'?
const events = await getUpcomingEvents(3);
new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata' });

// ✅
const events = await getUpcomingEvents(UPCOMING_EVENTS_SECTION_LIMIT);
new Intl.DateTimeFormat(EVENT_DATE_LOCALE, { timeZone: EVENT_TIME_ZONE });
```

### The narrow exceptions

- **Generated files.** Prisma's client is generated with its own header; leave it.
- **Directives.** `'use client'`, `@ts-expect-error` (which needs a reason
  after it), `eslint-disable` (which needs review approval).
- **Documentation files.** `README.md` and `docs/` are documentation, not
  comments. That is where the "why" belongs.

If you genuinely cannot express something without a comment, that is worth
raising in review — it usually means a name, a file, or a boundary is missing.

## Imports

See [03-imports-and-exports.md](03-imports-and-exports.md).

## Accessibility

Not polish. A keyboard user has to be able to use the site on day one.

- Semantic HTML first: `<button>` for actions, `<a>` for navigation. A `<div>`
  with an `onClick` cannot be focused or activated by keyboard.
- Every image needs `alt`. Decorative images get `alt=""`.
- Every input needs an associated `<label>`.
- One `<h1>` per page; do not skip heading levels for visual size.
- Visible focus styles. Never `outline: none` without a replacement.
- Colour is never the only signal — an error must not be "the red one".

ESLint catches the common cases. Test by unplugging your mouse and tabbing
through what you built.

## Responsive UI

Mobile first. Most visitors are on a phone.

```tsx
<div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
```

Base styles for narrow screens, `sm:`/`md:`/`lg:` to add as space allows. Check
at 360px before opening a PR.

## Dependencies

Adding a dependency is a decision with a long tail: bundle size, security
surface, and something to maintain after you graduate.

Before adding one, ask:

1. Can the platform do this? (`Intl` for dates, `fetch`, `crypto.randomUUID`)
2. Is it 20 lines we could own?
3. Is it maintained — recent releases, open issues being answered?
4. How large is it? Check bundlephobia for anything client-side.

Say in the PR why it is needed. Adding a date library to format one date is not
worth 70KB on every visitor's phone.
