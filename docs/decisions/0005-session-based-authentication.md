# ADR-0005: Server-side sessions with httpOnly cookies, not JWTs

- **Status:** Accepted
- **Date:** 2026-09-23
- **Deciders:** Coding Pundit maintainers

## Problem

How does the CMS keep a member signed in, and how does the API know who is
making a request?

## Context

Two requirements shape this:

**Revocation must be immediate.** A Super Admin suspending an account, or
revoking a role, needs that to take effect now. "Within fifteen minutes" is not
acceptable for the action you take when something has gone wrong.

**Contributors are learning.** Token storage is one of the most reliably
mishandled parts of web authentication. `localStorage.setItem('token', ...)` is
in countless tutorials, and it means any XSS gives an attacker a working
credential they can exfiltrate.

Our clients are first-party browsers on our own domains. There is no mobile app
and no third-party integration.

## Decision

Server-side sessions:

- On login, generate a random token; store its SHA-256 hash as a `Session` row;
  set the raw token as a cookie.
- Cookie flags: `httpOnly`, `Secure` in production, `SameSite=Lax`, with an
  expiry.
- Each request looks up the session, checks expiry, and loads the user.
- Logout, suspension, role change, or password change deletes the rows.

Only the hash is stored, so a leaked database backup does not hand over live
sessions.

## Alternatives considered

### JWT access tokens (with or without refresh tokens)

The common modern default, and genuinely good for its use case: stateless
verification across many services, and third-party clients.

Rejected because the property that makes JWTs attractive — no database lookup —
is the property we cannot have. A stateless token stays valid until it expires,
by design. To revoke one you need a denylist, which is a database lookup on
every request.

At that point you have taken on JWT's complexity (signing keys, expiry windows,
refresh rotation, clock skew) and paid for it with a database lookup anyway.
Sessions do the same job with one table and no cryptography for a contributor to
get subtly wrong.

There is also a concrete failure mode worth naming: with a 15-minute access
token, a member who is suspended for misusing the CMS keeps working for up to
fifteen more minutes. That is precisely the window in which someone is most
likely to do damage.

### JWT in an httpOnly cookie

Fixes the storage problem, keeps the revocation problem. Strictly worse than a
session for our case: same lookup requirement, more moving parts.

### A third-party auth provider (Auth0, Clerk, Supabase Auth)

Less code and a better-audited implementation than we will write.

Rejected on three grounds: cost at a club budget beyond free tiers; self-hosting
is a stated goal, and an external identity provider undermines it; and our
authorization model (approval workflow, roles as data, Super Admin as a flag) is
specific enough that we would be building most of it anyway, on top of someone
else's user model.

## Consequences

**Easier**

- Revocation is a `DELETE`. Suspension takes effect on the next request.
- No token handling in frontend code at all — the cookie is invisible to
  JavaScript, so XSS cannot steal it.
- We can list a member's active sessions and end them individually.
- Fewer concepts for contributors to learn.

**Harder, or costly**

- A database lookup per authenticated request. At our scale, an indexed lookup
  on a table with hundreds of rows — irrelevant. Cacheable later if it is not.
- Requires CSRF protection. `SameSite=Lax` covers most of it; Phase 2 adds a
  double-submit token for state-changing requests.
- Cross-origin cookies need correct CORS configuration, which is fiddly in
  development.
- Expired sessions need periodic cleanup.
- A future mobile app would need a different mechanism. Acceptable; that is a
  real decision to make then, not a reason to complicate this one now.

## Revisit when

We need to authenticate non-browser clients, or session lookups become a
measured bottleneck.
