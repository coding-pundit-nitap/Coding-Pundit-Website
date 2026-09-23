# API conventions

Everything a frontend developer needs to consume our API, and everything a
backend developer needs to build one that looks like the rest.

## Base URL

```
http://localhost:4000/api/v1      development
https://api.<domain>/api/v1       production
```

## URLs

- Plural nouns: `/events`, `/members`, `/roles`
- kebab-case for multi-word: `/audit-logs`
- Nesting shows ownership: `/events/:eventId/registrations`
- **No verbs** — the HTTP method is the verb

```
✅ GET    /events
✅ POST   /events
✅ GET    /events/:id
✅ PATCH  /events/:id
✅ DELETE /events/:id

❌ GET  /getEvents
❌ POST /events/create
```

### The exception: state transitions

Some actions are not CRUD, and pretending otherwise makes them unclear.

```
POST /members/:id/approve
POST /members/:id/suspend
POST /events/:id/publish
```

Approving a member is not "editing a member" — it has its own permission, its
own audit entry, and its own side effects. `PATCH /members/:id { status:
"ACTIVE" }` would hide all of that behind a general-purpose edit endpoint, and
the permission check would have to inspect the body to know what was really
being asked.

Use this sparingly: a distinct action, a distinct permission, a distinct audit
entry.

## Methods

| Method   | Use                                       | Idempotent |
| -------- | ----------------------------------------- | ---------- |
| `GET`    | Read. Never changes anything.             | Yes        |
| `POST`   | Create, or a state transition             | No         |
| `PATCH`  | Partial update — send only changed fields | No         |
| `PUT`    | Full replacement (rare — prefer PATCH)    | Yes        |
| `DELETE` | Remove                                    | Yes        |

A `GET` must never have side effects. Browsers, proxies, and link previews all
issue `GET`s on their own.

## Responses

**Success**

```json
{ "data": { "id": "...", "title": "Intro to Open Source" } }
```

**List**

```json
{
  "data": [ ... ],
  "meta": { "pagination": { "page": 1, "limit": 20, "total": 47, "totalPages": 3 } }
}
```

**Error**

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Some fields need attention",
    "details": [{ "field": "email", "message": "Must be an @nitap.ac.in address" }]
  },
  "requestId": "req-a1b2c3"
}
```

Always the same shape, so a client has one code path for failure instead of one
per endpoint. `meta` keeps pagination out of the resource itself. `requestId`
turns "the site broke" into a single searchable log line.

## Status codes

| Code  | When                                     |
| ----- | ---------------------------------------- |
| `200` | Success with a body                      |
| `201` | Created — include the new resource       |
| `204` | Success, no body (typically DELETE)      |
| `400` | Malformed request                        |
| `401` | Not signed in, or session expired        |
| `403` | Signed in, not allowed                   |
| `404` | Not found                                |
| `409` | Conflict — e.g. that email is registered |
| `422` | Well-formed but failed validation        |
| `429` | Rate limited                             |
| `500` | Our fault                                |

**401 vs 403:** 401 means _we do not know who you are_ — signing in might help.
403 means _we know exactly who you are and the answer is no_ — signing in again
will not.

## Error codes

Clients switch on `error.code`, never on `error.message`. Messages are for
humans and will be reworded; codes are the contract. The list is
`ERROR_CODES` in `@pundit/contracts`.

## Pagination

```
GET /events?page=2&limit=20
```

Default `limit` 20, maximum 100. The cap is not politeness — an uncapped
`limit=100000` is a one-request denial of service.

We use offset pagination: it supports jumping to a page, which admin tables
need, and it is simple to reason about. If a public feed later grows large
enough for deep-page performance to hurt, we will add cursor pagination for that
endpoint specifically rather than changing everything.

## Filtering and sorting

```
GET /events?status=published&sort=-startsAt
```

- Filters are named query params. Only documented ones are honoured; unknown
  params are ignored, never passed through to the database.
- `sort` takes one field, `-` prefix for descending.
- **Sortable and filterable fields are an allowlist per endpoint.** Accepting an
  arbitrary column name lets a caller sort by `passwordHash` and infer its
  contents an ordering at a time.

## Authentication

Sessions are httpOnly cookies. Browser clients send `credentials: 'include'`;
no token is ever read or stored by JavaScript.
→ [08-auth-and-authorization.md](08-auth-and-authorization.md)

## Dates

Always ISO 8601 UTC: `"2026-10-12T10:00:00.000Z"`. Formatting for a reader is
the frontend's job, in the reader's timezone. An API that returns
`"12 Oct, 3:30 PM"` has thrown away information and guessed at a timezone.

## Naming in payloads

`camelCase` for every field, matching TypeScript, so nothing has to be
transformed between the wire and the code.

## Checklist for a new endpoint

- [ ] URL is a plural noun; the method is the verb
- [ ] Request and response schemas are in `@pundit/contracts`
- [ ] Input is `parse`d, never cast with `as`
- [ ] Response uses the envelope (`ok()` / `paginated()`)
- [ ] Correct status code, `201` for creates
- [ ] Authorization declared in `preHandler`
- [ ] Lists are paginated with a capped limit
- [ ] Sortable/filterable fields are an allowlist
- [ ] Errors are thrown as `AppError` subclasses
- [ ] Integration tests cover the happy path and every denial
