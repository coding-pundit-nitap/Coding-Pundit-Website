# @pundit/cms — administrative portal

The internal tool authorised Coding Pundit members use to manage what appears on
the public website.

**Status: scaffolded, Phase 3.** See `docs/roadmap.md`.

## Same architecture as the public site

The CMS follows exactly the conventions in
`docs/architecture/03-frontend-architecture.md` — the same layers, the same
lint boundaries, the same naming. Learn one app and you can work in the other.

One difference worth noting: the CMS leans more on `features/` and less on
`sections/`. An admin screen is usually _one_ domain's management UI, not a
composition of marketing blocks. Expect `features/members`, `features/events`,
`features/roles`, each with the list, form, and detail views for its domain.

```
src/
  app/
    (auth)/         login, register           — public
    (dashboard)/    the authenticated tool    — requires an ACTIVE session
  features/
    auth/           session state, permission helpers
    members/        approval queue, member list        [Super Admin]
    roles/          role and permission management     [Super Admin]
    content/        drafting and publishing
  components/       shell, nav, tables, form scaffolding
  lib/              api client, env
```

## Two rules specific to this app

**1. Never mix CMS code into `apps/web`.** They are different products with
different users and different risk profiles. Shared code goes through
`packages/`, never through a relative import across app boundaries.

**2. Permission checks in the UI are a courtesy, not a control.** Hiding a
button stops a member being confused; it does not stop anyone calling the API.
Every privileged action **must** be enforced server-side in `apps/api`. A UI
check with no matching API check is a security bug, and reviewers should treat
it as one. See `docs/conventions/07-security.md`.
