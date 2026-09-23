# ADR-0002: Layered frontend with lint-enforced one-way imports

- **Status:** Accepted
- **Date:** 2026-09-23
- **Deciders:** Coding Pundit maintainers

## Problem

How do we organise frontend code so it stays navigable as the site grows from
one page to twenty, built by contributors who rotate yearly?

## Context

The failure mode we are avoiding is specific and extremely common in student
projects:

- `components/` with 60 unrelated files
- `HomePage.tsx` at 800 lines
- three similar-but-different event cards, because finding the existing one was
  harder than writing a new one
- `utils.ts` that everything imports and nobody dares change

This does not come from bad developers. It comes from the absence of an obvious
answer to "where does this go?", repeated a few hundred times under deadline.

## Decision

Five layers, with imports flowing downward only:

```
app/        routes — thin, compose sections
sections/   one visible band of one page
features/   a domain: events, team, announcements
components/ app-wide, domain-free components
lib/ config/ types/ + @pundit/ui
```

Rules:

- A layer may import from layers below it. Never above.
- Sections may not import other sections.
- Features may not import sections or routes.
- `components/`, `lib/`, `config/` may not import features.
- Features are imported through their `index.ts`; deep paths are rejected.

**All of it enforced by ESLint**, in `tooling/eslint-config/next.js`, with error
messages that say what to do instead.

## Alternatives considered

### Flat `components/` + `pages/`

The default React tutorial structure. Fine to about ten components.

Rejected because it has no answer to "where does this go?" beyond "components",
so everything goes there, and it becomes a folder you scroll rather than
navigate. Finding an existing component becomes harder than writing a new one,
which is precisely how duplicates appear.

### Feature-first only, with no sections layer

A common and respectable structure: everything is a feature, pages import from
features.

Rejected because page composition is genuinely not a domain. The homepage's hero
is not a feature — it has no reusable logic and belongs to no domain. Forcing it
into `features/` produces `features/homepage/`, `features/aboutpage/`, and the
word "feature" stops meaning anything. The section layer names the thing that
actually exists: a page-specific band of layout.

### Atomic Design (atoms / molecules / organisms)

Rejected because the categories are subjective. Is a search bar a molecule or an
organism? Two developers will answer differently, and in a team that turns over
yearly there is no accumulated convention to settle it. Our categories are
answerable from the code itself: does it know about a domain, and is it tied to
one page?

### Documenting the layers without enforcing them

This is what most projects do, and it is why most projects' documented
architecture does not match their code.

Rejected because architecture that lives only in a document drifts — not through
defiance, but through a deadline at 2am. The linter is the version that is still
true next year.

## Consequences

**Easier**

- "Where does this go?" has one answer, derivable from two questions.
- The blast radius of a change is always downward, and findable.
- Deleting a page deletes only its sections.
- Features can be restructured internally without breaking anyone.
- Circular imports between layers are structurally impossible.

**Harder, or costly**

- More folders than a small project needs. The homepage alone involves three
  layers.
- New contributors must learn the distinction before they are productive — the
  reason [04-sections-and-features.md](../architecture/04-sections-and-features.md)
  exists.
- The linter will occasionally block something that is genuinely fine. That is a
  design conversation, not a reason to add `eslint-disable`.
- Some code is genuinely ambiguous. We accept an imperfect placement over a long
  debate; moving it later is cheap.

## Revisit when

The section layer turns out to be unused (everything is a feature), or
contributors consistently place things in the same wrong layer — which would
mean the boundary is wrong, not the people.
