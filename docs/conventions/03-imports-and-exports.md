# Imports and exports

## Named exports, not default

```ts
// ✅
export function EventCard() {}

// ❌
export default function EventCard() {}
```

Why: a default export can be imported under any name, so the same component
becomes `EventCard` in one file and `Card` in another, and grep stops working.
Named exports also let an IDE auto-import and auto-rename reliably.

**The exception is Next.js**, which requires default exports from `page.tsx`,
`layout.tsx`, `error.tsx`, and friends. Follow the framework there.

## Import order

Prettier does not sort imports, so we keep them in groups by hand, separated by
blank lines:

```ts
// 1. Node built-ins
import { randomUUID } from 'node:crypto';

// 2. External packages
import { z } from 'zod';
import Link from 'next/link';

// 3. Our workspace packages
import { Button } from '@pundit/ui';
import { PERMISSIONS } from '@pundit/contracts';

// 4. This app, by alias
import { getUpcomingEvents } from '@/features/events';

// 5. Relative
import { formatEventDate } from '../lib/format-event-date';

// 6. Types (or inline `import type` above)
import type { Event } from '../types';
```

The order goes from "furthest away" to "closest", so a reader can see a file's
external surface at a glance.

## `@/` for crossing modules, relative for staying inside

```ts
// Inside features/events/components/EventCard/EventCard.tsx

// ✅ same feature — relative
import { formatEventDate } from '../../lib/format-event-date';

// ✅ different module — alias
import { Button } from '@pundit/ui';
import { siteConfig } from '@/config/site.config';

// ❌ climbing out with relative paths
import { siteConfig } from '../../../../config/site.config';
```

This is not only readability. `../../../` breaks the moment a file moves, and it
hides which module you are actually depending on — the whole point of the
layering rules. The alias makes a boundary crossing visible, which is what lets
the linter check it.

## Never import a module's internals

```ts
// ✅
import { getUpcomingEvents, EventCard } from '@/features/events';

// ❌ — ESLint rejects this
import { getUpcomingEvents } from '@/features/events/api/events.api';
```

A feature's `index.ts` is its contract. Importing past it means the feature's
author cannot move a file without breaking your code — and then nobody
restructures anything.

## Barrel files

Because responsibilities are split across many small files, barrels are what
keep imports short. They are used at three levels, and each has a rule.

### 1. Folder barrels — `export *`

A folder groups files with one responsibility, so re-exporting all of them is
exactly the intent.

```ts
// features/events/constants/index.ts
export * from './event.constants';

// features/events/interfaces/index.ts
export type * from './event.interface';
```

Use `export type *` for folders that contain only types. It keeps the erasure
explicit and costs nothing at runtime.

### 2. Module barrels — `export *` over folder barrels

```ts
// features/events/index.ts
export * from './api';
export * from './components';
export * from './constants';
export type * from './interfaces';
```

The module's surface is the union of its folders' surfaces. What a folder does
**not** export is what stays private — so privacy is decided in the folder
barrel, one level down, where the author can see the files.

### 3. Component barrels — explicit

A component module is the smallest public unit, so it names what it exports.

```ts
// components/EventCard/index.ts
export { EventCard } from './EventCard';
export type { EventCardProps } from './EventCard.interface';
```

`EventCard.constants.ts` is deliberately absent: those class strings are an
implementation detail, and a caller reaching for them is a caller about to
depend on our styling.

### Where a barrel is wrong

Do not put one over a folder of **unrelated** files just to shorten an import.
That pulls in the module graph of everything for one symbol, hurts
tree-shaking, and makes accidental circular imports easy to create and hard to
trace. The test is whether the folder has a single responsibility — which, with
our file suffixes, it will if the files were named honestly.

### Barrels contain no logic

An `index.ts` re-exports and does nothing else. No constants, no helpers, no
side effects. The moment it has a body, it becomes a file nobody thinks to look
in.

## Type imports

```ts
import type { Event } from '../types';
import { type ReactNode, useState } from 'react';
```

Marking type-only imports lets the bundler erase them cleanly and tells a reader
at a glance which imports are data and which are shape. ESLint enforces it and
can fix it automatically.

## Circular imports

A imports B imports A. Symptom: `undefined is not a function` at runtime, in a
place where nothing looks wrong.

Our layering makes cycles between layers impossible. Within a layer they are
still possible. If you hit one, the fix is almost never a clever re-order — it
is that the two files share a concept neither of them owns. Extract it into a
third file that both import.
