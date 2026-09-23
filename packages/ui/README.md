# @pundit/ui

The shared design system: domain-free, reusable building blocks used by both the
public website and the CMS.

```
src/
  components/
    Button/
      Button.tsx              markup and behaviour
      Button.interface.ts     props
      Button.constants.ts     variant and size class maps
      index.ts
    index.ts
  lib/
    cn/
      cn.ts
      index.ts
  styles/
    theme.css                 design tokens
  types/
    component.types.ts        shared Size and Variant unions
  index.ts
```

## One folder per component

Every component is a folder. Props go in `*.interface.ts`, class maps and
defaults in `*.constants.ts`, markup in the `.tsx`. There are no code comments
in this codebase, so a named constant like `BUTTON_VARIANT_CLASSES` is how the
intent gets stated.

The `index.ts` is explicit about what leaves the folder: `Button` and its prop
types, not `Button.constants.ts`. Those class strings are an implementation
detail, and a caller reaching for them is a caller about to depend on our
styling.

## What belongs here

A component belongs in `@pundit/ui` when **all** of these are true:

- It has no domain knowledge. It does not know what an event or a member is.
- It fetches no data and reads no API.
- Both apps use it, or we are confident both will.
- Its props describe _appearance and behaviour_, not _content meaning_.

Examples: `Button`, `Input`, `Dialog`, `Badge`, `Card`, `Spinner`, `Table`.

## What does NOT belong here

| Thing                  | Where it goes instead                       |
| ---------------------- | ------------------------------------------- |
| `EventCard`            | `apps/web/src/features/events/components/`  |
| `MemberApprovalRow`    | `apps/cms/src/features/members/components/` |
| `SiteHeader`           | `apps/web/src/components/layout/`           |
| `useCurrentUser`       | `apps/cms/src/features/auth/`               |
| Anything fetching data | a feature, in the app that needs it         |

## The promotion rule

**Do not start here.** Build a component inside the feature that needs it. Move
it to `@pundit/ui` only when a _second, unrelated_ place needs the same thing
and the two uses genuinely want the same behaviour.

"Two files import it" is not the test. The test is: _would a change requested by
one caller be wrong for the other?_ If yes, they are two components that happen
to look alike today, and merging them creates a component with a `variant` prop
for every difference.

Because each component is a self-contained folder, promoting it later is a
`git mv` of one directory.

## Styling

Tailwind CSS v4, with tokens in `src/styles/theme.css`. Use semantic token
classes (`bg-surface`, `text-muted`), never raw hex values — a hex code in a
component is a design token nobody has named yet.
