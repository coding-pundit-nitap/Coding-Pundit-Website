# CMS architecture

**Status: scaffolded. Implementation is Phase 3** — see [roadmap.md](../roadmap.md).

The CMS is where authorised members manage what appears on the public website.

## Same conventions, different centre of gravity

The CMS uses exactly the frontend architecture in
[03-frontend-architecture.md](03-frontend-architecture.md) — same layers, same
one-way imports, same naming, same lint rules. Learn one app, work in both.

The difference is proportion. The public site is composition-heavy: many pages,
each assembled from marketing sections. The CMS is domain-heavy: each screen is
one domain's management UI. So expect the CMS to lean on `features/` and use
`sections/` rarely.

```
apps/cms/src/
├── app/
│   ├── (auth)/
│   │   ├── login/                  public
│   │   └── register/               public
│   └── (dashboard)/
│       ├── layout.tsx              requires an ACTIVE session — enforced once, here
│       ├── content/                drafting and publishing
│       ├── members/                approval queue          [Super Admin]
│       └── roles/                  role management         [Super Admin]
│
├── features/                       same shape as apps/web
│   ├── auth/
│   │   ├── api/                    session, current user
│   │   ├── components/<Name>/
│   │   ├── constants/
│   │   ├── hooks/                  usePermission, useCurrentUser
│   │   ├── interfaces/
│   │   └── index.ts
│   ├── members/                    approval queue, member list
│   ├── roles/                      role and permission editing
│   └── content/                    editor, draft/publish workflow
│
├── sections/                       used sparingly — see below
├── components/                     app shell, nav, data tables, form scaffolding
├── lib/                            api client, env
├── config/
└── types/
```

Same file suffixes, same barrels, same lint boundaries as the public site —
`apps/cms/eslint.config.mjs` extends the identical `@pundit/eslint-config/next`.
`pnpm new:section <page> <slot> --app cms` scaffolds here too.

## Why route groups map to access levels

`(auth)` is public; `(dashboard)` requires a session. The check lives in the
group's `layout.tsx`, so it runs for every page inside it.

The alternative — a check at the top of each page — works right up until someone
adds a page and forgets. That failure is silent, and it exposes admin data. One
check per access level cannot be forgotten by a new page, because the page did
not write it.

## Three tiers of access

| Tier        | Requirement            | Screens                     |
| ----------- | ---------------------- | --------------------------- |
| Public      | none                   | login, register             |
| Member      | `ACTIVE` session       | dashboard, own profile      |
| Permission  | e.g. `content:publish` | content editing, publishing |
| Super Admin | `isSuperAdmin` flag    | members, roles              |

## The rule that matters most

**A permission check in the CMS is a courtesy, not a control.**

Hiding the "Delete" button stops a member being confused by an action they
cannot take. It does not stop anyone calling the API directly — a browser
devtools console is all it takes.

**Every privileged action must be enforced in `apps/api`.** The CMS check is for
usability; the API check is the security boundary. A UI check with no matching
API check is a security bug, and reviewers treat it as one.

→ [08-auth-and-authorization.md](08-auth-and-authorization.md),
[conventions/07-security.md](../conventions/07-security.md)

## Content workflow

Content has a status: `DRAFT` → `PUBLISHED` → `ARCHIVED`.

`content:write` and `content:publish` are separate permissions, which is what
makes the draft state meaningful: a new member can write and edit without being
able to put anything on the public site. Without the split, editing a page _is_
editing the live site, and onboarding a junior means trusting them with the
homepage on day one.

## Shared code between CMS and website

Through `packages/` only. Never a relative import across app boundaries.

- Generic components (`Button`, `Table`, `Dialog`) → `@pundit/ui`
- API shapes → `@pundit/contracts`
- Anything CMS-specific → stays in `apps/cms`

If you find yourself wanting `import { X } from '../../../web/src/...'`, stop.
Either it is genuinely shared and belongs in a package, or it is two things that
look alike today and will not tomorrow.
