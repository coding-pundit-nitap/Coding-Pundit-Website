# Deployment

**Status: designed, not built. Phase 4.**

Documented now so the boundaries are clear. **You do not need to understand any
of this to contribute.** If you are here to build a page, this page is not for
you yet.

## Intended shape: self-hosted, Docker Compose

```
                      internet
                          │
                    ┌─────▼──────┐
                    │  Caddy     │  TLS, routing
                    └─────┬──────┘
          ┌───────────────┼───────────────┐
          │               │               │
   ┌──────▼─────┐  ┌──────▼─────┐  ┌──────▼─────┐
   │ web  :3000 │  │ cms  :3001 │  │ api  :4000 │
   └────────────┘  └────────────┘  └──────┬─────┘
                                          │
                              ┌───────────┴─────────┐
                        ┌─────▼──────┐      ┌───────▼──────┐
                        │ PostgreSQL │      │    MinIO     │
                        └────────────┘      └──────────────┘
```

| Hostname                      | Serves           |
| ----------------------------- | ---------------- |
| `codingpundit.<domain>`       | Public website   |
| `cms.codingpundit.<domain>`   | CMS              |
| `api.codingpundit.<domain>`   | API              |
| `media.codingpundit.<domain>` | MinIO, read-only |

**Why self-hosted:** the institute has infrastructure, and a club budget does
not stretch to managed services indefinitely. It also means the data stays with
the institute.

**Why Caddy over nginx:** automatic TLS certificate provisioning and renewal,
and a config file a student can read. nginx is more powerful; we do not need
that power, and an expired certificate because nobody remembered to renew it is
a real and common outage.

## Network boundaries

Only Caddy is exposed to the internet. Postgres and MinIO are on an internal
Docker network with no published ports — the API reaches them by service name.

A database reachable from the internet is the single most common cause of a
student project being compromised. It is worth stating explicitly as a rule, not
leaving as an accident of configuration.

## Secrets

- Never in the repository. `.env` is gitignored; `.env.example` holds
  placeholders only.
- Production secrets live on the server, readable only by the deploy user.
- `SESSION_SECRET` and database credentials are generated per environment.
  Development values are never reused in production — and an example file value
  is a published value.
- Rotating a secret is a documented procedure, not an improvisation during an
  incident.

## Deployment flow (planned)

```
merge to main
      │
      ▼
  CI: lint, typecheck, test, build
      │
      ▼
  build Docker images, tag with the commit
      │
      ▼
  deploy to the server
      │
      ▼
  run migrations  (prisma migrate deploy)
      │
      ▼
  restart services, health-check
```

Migrations run **before** the new code starts, and must be backwards-compatible
with the old code for the moments both are live.

## Backups

Once there is real data:

- Nightly `pg_dump`, retained for 30 days, stored off the application server.
- MinIO data included.
- **Restore is tested quarterly.** A backup nobody has restored is not a backup
  — it is a file that might be one.

## What is not in scope yet

Monitoring, alerting, log aggregation, autoscaling, CDN, blue/green deploys.
All reasonable, none of them the difference between the club having a website
and not having one. Phase 5.
