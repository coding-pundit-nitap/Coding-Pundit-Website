# Security

Written for contributors, not security engineers. You do not need to know
everything here — you need to know which rules apply to the code you are
writing, and to ask when you are unsure.

**The one rule that matters most:** if you are not sure whether something is
safe, ask before merging. Nobody will mind the question.

## The threat model, honestly

We are a student club website. We are not defending against a nation state. We
_are_ defending against:

- An automated scanner finding an exposed database or an admin endpoint
- A student discovering they can grant themselves President in the CMS
- A leaked credential in the Git history
- A member's password being reused elsewhere after our database leaks
- Someone defacing the public site before a recruitment drive

Those are realistic, and each has happened to a project like ours.

## Rules by what you are building

### Building a UI

**A permission check in the CMS is a courtesy, not a control.** Hiding a button
stops a member being confused by an action they cannot take. It stops nothing
else — a devtools console is all it takes to call the API directly.

**Never put a secret in frontend code.** Anything reaching the browser is
public, including `NEXT_PUBLIC_*` variables. If a value must stay secret, it
belongs in the API.

**Never render unsanitised HTML.** `dangerouslySetInnerHTML` with user content
is how a stored XSS lands. If rich text is genuinely needed, it gets sanitised
server-side and reviewed by an admin.

### Building an API endpoint

**Validate every input with a Zod schema.** Never `as SomeType` on
`request.body` — that is a lie told to the compiler and checks nothing at
runtime.

**Declare authorization in `preHandler`**, so a reviewer can see the access
level without reading the handler.

**Never interpolate into a query.** Prisma parameterises everything; if you ever
reach for `$queryRawUnsafe`, that needs an admin's review and a good reason.

**Never return a database row directly.** Serialise through a contract schema —
that is what stops `passwordHash` reaching a browser because someone added a
`select` and forgot.

**Allowlist sortable and filterable fields.** Accepting an arbitrary column name
lets a caller sort by `passwordHash` and infer its contents an ordering at a
time.

**Do not leak existence.** "Invalid email or password" for both a wrong password
and an unknown account — otherwise the login form becomes a way to enumerate who
has an account.

### Touching auth or roles

Read [architecture/08-auth-and-authorization.md](../architecture/08-auth-and-authorization.md)
first. In short:

- Passwords: Argon2id, never a fast hash.
- Sessions: httpOnly cookies, hashed in the database, revocable.
- Privilege management is Super Admin only, checked on the `isSuperAdmin` flag,
  which no endpoint writes.
- Nobody modifies their own roles or status.
- Every privileged action writes an audit entry.

**Changes here need two reviews, at least one from an admin.** Auth and
authorization paths are admin-owned in CODEOWNERS, so GitHub will request them
for you.

### Handling uploads

Phase 4, rules in
[architecture/10-storage-and-media.md](../architecture/10-storage-and-media.md).
The short version: allowlist types, verify content not extension, cap the size
at the storage layer, generate the key server-side, and never serve uploads from
the CMS origin.

## Secrets

**Never commit a secret.** Not in code, not in a config file, not in a test
fixture, not "temporarily".

If you commit one: tell a maintainer immediately and **rotate it**. Deleting the
file does not help — it is in the history, and on every clone. Rotating is the
only fix, and doing it in the first hour is much cheaper than in the first week.

Rules:

- `.env` is gitignored. `.env.example` holds placeholders only.
- Add every new variable to `.env.example` in the same commit, so nobody's setup
  breaks silently.
- Development secrets are never reused in production. A value in an example file
  is a published value.

## Dependencies

A dependency is code you are shipping without reading.

- Prefer fewer, well-maintained packages.
- Check it is actually maintained before adding it.
- `pnpm audit` before a release; upgrade anything high severity.
- Be suspicious of a package with a name one character from a popular one.

## Current posture, and what is deferred

**In place now:** environment validated at boot, security headers, CORS
allowlisted, global rate limiting, generic error responses, no secrets in the
repository, architecture that keeps the database behind one service.

**Phase 2:** Argon2id hashing, session cookies, permission checks, audit
logging, tighter limits on login and registration, CSRF protection.

**Phase 4:** upload validation, TLS, secrets management, backups.

**Phase 5:** dependency scanning in CI, log aggregation, alerting.

Deferring is a schedule, not a decision to skip. Each item is scheduled in
[roadmap.md](../roadmap.md).

## If you find a vulnerability

**Do not open a public issue.** Message a maintainer directly with what you
found and how to reproduce it.

Finding one is a contribution, not an accusation. It is genuinely one of the
more useful things anyone can do here.
