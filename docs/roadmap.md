# Roadmap

What is built, what is next, and what is deliberately deferred.

**Why this page matters:** knowing which phase we are in tells you whether a
missing piece is a bug or simply not built yet. It also stops us from building
Phase 4 infrastructure before the club has a website.

---

## Phase 0 — Foundation ✅ Complete

The repository, the conventions, and the documentation.

- Monorepo: pnpm workspaces, Turborepo, three workspace roots
- Shared TypeScript and ESLint configs, with architecture boundaries as lint rules
- `@pundit/contracts` with the response envelope, pagination, and the permission catalogue
- `@pundit/db` with the identity and authorization schema
- `@pundit/ui` with design tokens and a reference component module
- `apps/web` with two reference features and three reference sections, covering
  both the plain server case and the interactive client case
- `apps/api` with a reference module, error handling, and env validation
- `apps/cms` scaffolded
- `pnpm new:section` generator so nobody starts from an empty folder
- CI: format, lint, typecheck, test, build
- Git workflow, PR template, CODEOWNERS, commit hooks
- Documentation, nine ADRs, and a complete worked walkthrough

**Outcome:** a junior developer can clone, read one page, and ship a section.

---

## Phase 1 — Public website 🔨 Current

Build the site the club actually needs. **No backend required.**

- Design system: typography, colour, spacing; `Button`, `Card`, `Input`, `Badge`, `EmptyState`
- Homepage: hero, about, latest news, upcoming events, highlights
- About, Events (list and detail), News, Team, Projects, Gallery, Contact
- Domain features with the data-source boundary in place
- Responsive down to 360px; keyboard navigable
- Metadata, sitemap, Open Graph images

**Where juniors work:** most of this phase. Sections and features, following
[Add a section to a page](playbooks/add-a-news-section.md).

**Done when:** the site is live, useful, and every read goes through a feature's
`api/` module rather than a component.

---

## Phase 2 — API and authentication

- Fastify modules: `auth`, `users`, `members`, `roles`
- Argon2id password hashing
- Session cookies with server-side sessions
- Registration restricted to institute email, starting as `PENDING`
- Approval workflow: Super Admin approves, rejects, suspends
- RBAC: roles as data, permissions as code
- `requireAuth`, `requirePermission`, `requireSuperAdmin`
- Audit logging for privileged actions
- Seed script for the first Super Admin and system roles
- Rate limiting on login and registration; CSRF protection
- Integration tests covering every authorization branch

**Reference:** [architecture/08-auth-and-authorization.md](architecture/08-auth-and-authorization.md)

**Done when:** a member can register, be approved, sign in, and be correctly
allowed or denied every action.

---

## Phase 3 — CMS and dynamic content

- CMS shell, login, dashboard
- Member approval queue and role management (Super Admin)
- First content domain end to end: events
- Draft → published workflow
- News, announcements, team, projects
- Public site switches from local content to the API
- **The switch is a change to `api/` modules only** — ADR-0008 paying off

**Done when:** the club can publish content without a developer.

---

## Phase 4 — Media and deployment

- MinIO, presigned uploads, media library
- Upload validation: type allowlist, content verification, size limits
- Docker images for all three apps
- Docker Compose with a reverse proxy, Postgres, MinIO
- TLS, secrets management, nightly backups
- CI/CD: build and deploy on merge to `main`
- Playwright E2E for the critical journeys

**Done when:** the platform is live on institute infrastructure and deploys are
routine.

---

## Phase 5 — Hardening

- Structured logging and log aggregation
- Error tracking and uptime monitoring
- Dependency scanning in CI
- Performance budgets and Lighthouse in CI
- Restore drills for backups
- A maintainer runbook

---

## Deliberately not doing yet

Each of these is a reasonable idea that would cost more than it returns today.

| Idea                             | Why not yet                                                                                |
| -------------------------------- | ------------------------------------------------------------------------------------------ |
| Microservices                    | Three apps and one database. Splitting further adds operations, not capability.            |
| GraphQL                          | Two first-party clients we control. REST is simpler and teaches transferable skills.       |
| Redis caching                    | No measured performance problem. Adding a cache before a bottleneck adds a stale-data bug. |
| Feature flags                    | Useful with continuous deployment. We have a release gate instead.                         |
| i18n                             | English is the working language on campus. The structure does not preclude it later.       |
| Mobile app                       | The website should be good on a phone first.                                               |
| A component library from scratch | Tailwind plus a handful of primitives covers what we need.                                 |
| Kubernetes                       | Three containers on one server.                                                            |

Revisit any of these when there is a concrete problem it solves — not because it
would look good on the repository.

---

## How work is chosen

1. Issues are opened for everything, labelled by phase and area.
2. `good first issue` marks work sized for someone new.
3. Building ahead of the current phase is usually the wrong call — Phase 4
   infrastructure is not useful before Phase 1 has shipped a website.
4. If you think a phase is wrong, say so in an issue. The roadmap is a plan, not
   a contract.
