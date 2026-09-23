# ADR-0006: Super Admin is a user flag, not a role or a permission

- **Status:** Accepted
- **Date:** 2026-09-23
- **Deciders:** Coding Pundit maintainers

## Problem

Someone must approve member accounts and assign roles. How is that authority
modelled?

## Context

Our authorization model is role-based: roles are database rows, and each grants
a set of permissions ([08-auth-and-authorization.md](../architecture/08-auth-and-authorization.md)).

The obvious extension is a `roles:assign` permission, held by an "Administrator"
role. That is what most RBAC tutorials do.

It contains a hole. If `roles:assign` is a permission, it can be granted by
editing a role. Anyone holding it can add it to a role they hold, or add
`content:delete` to their own role, or create a new role with every permission
and assign it to themselves. One over-broad grant — the kind that happens when a
committee hands out roles quickly at the start of a term — and any member can
become an administrator.

This is not theoretical. It is the standard failure of self-administering RBAC
systems.

## Decision

Administrative authority is **`User.isSuperAdmin`**, a boolean column.

- It is **not** a role, so it cannot be granted by editing roles.
- It is **not** a permission, so it cannot be bundled into one.
- **No API endpoint writes it.** It is set by the seed script or a deliberate
  manual migration.

Super Admin alone may: approve or reject accounts, suspend or reactivate, create
or edit or delete roles, change a role's permissions, assign or revoke roles,
and grant or remove Super Admin.

The permission catalogue in `@pundit/contracts` contains no `roles:assign`, no
`members:approve`, no `roles:create` — and says in a comment why.

### Additional enforcement

Even though the flag check covers it, the implementation holds all of these.
Defence in depth means one mistake is not a breach.

1. Role and approval endpoints check `isSuperAdmin`. No permission-based path.
2. Nobody may grant a permission they do not hold.
3. Nobody may modify their own roles, status, or flag — including the Super
   Admin. Self-modification is how a mistake becomes irreversible.
4. `isSuperAdmin` is never settable through any endpoint.
5. Every privileged action writes an `AuditLog` row.

## Alternatives considered

### A `roles:assign` permission on an Administrator role

The conventional design. Rejected — it is the problem statement. The hole is not
fixable by being careful, because being careful is exactly what fails at the
start of a term when roles are handed out in a hurry.

### A role hierarchy, where a role may only assign roles below it

Used by larger systems and it does work.

Rejected on complexity against benefit. It requires modelling rank, handling
equal ranks, and getting the comparison right in every check — and a subtle bug
in that comparison is a privilege escalation. Our club has one person who needs
this authority. A hierarchy is machinery for a problem we do not have.

### A system role named `super-admin`, protected by `isSystem: true`

Closer, and it keeps the model uniform. Rejected because the protection is a
convention enforced by code that could be changed. The moment someone adds a
"bulk role assignment" feature without knowing about `isSystem`, the protection
is gone.

A column with no write path is protected by the _absence_ of code, which nobody
can accidentally weaken.

## Consequences

**Easier**

- Privilege escalation through the CMS is not something the API can express.
  There is no endpoint to get wrong.
- The rule is one sentence: _only Super Admin manages members and roles._
- The permission catalogue stays about content, which is what most members need.
- Auditing is simple — a short list of endpoints require the flag.

**Harder, or costly**

- The first Super Admin must be created by a seed script. Chicken-and-egg,
  solved deliberately at deployment rather than by an open registration path.
- Adding a second Super Admin requires an existing one, which is correct but
  means there is no self-service recovery. If the only Super Admin loses access,
  recovery is a maintainer with database access.
- The model is slightly non-uniform: most authority is permissions, this one is
  a flag. We consider that a feature — the exception is visible.
- No delegation. A President cannot hand approval duty to a Secretary without
  being made Super Admin. Acceptable for a club of this size; revisit if it
  becomes a real burden.

## Revisit when

Multiple people need to manage roles without full Super Admin authority, or the
club grows enough that approvals become a bottleneck on one person.
