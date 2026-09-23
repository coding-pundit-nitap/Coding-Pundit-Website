# Storage and media

**Status: designed, not built. Phase 4.**

You do not need any of this to work on the website, the API, or the CMS today.
It is written down so that when we build it, the boundaries are already decided
— and so that code written before then does not make it harder.

## What needs storing

Event posters, member photos, gallery images, documents, and other uploads.

## Why not the database

Files in Postgres bloat the database, slow every backup, and mean the API has to
stream bytes it has no business handling. Object storage is built for this.

## The intended architecture

**MinIO**, S3-compatible, self-hosted alongside our other services.

S3-compatible matters: the same SDK and the same code work against MinIO today
and against any S3 provider later. Choosing a proprietary API would tie us to
one host for no benefit.

```
   CMS                     API                   MinIO
    │                       │                      │
    │─ POST /media/upload ─▶│                      │
    │   (filename, type)    │                      │
    │                       │─ check permission    │
    │                       │─ validate type/size  │
    │                       │─ create MediaAsset   │
    │                       │─ presigned PUT URL ─▶│
    │◀── { uploadUrl, id } ─│                      │
    │                                              │
    │──────── PUT file directly ──────────────────▶│
    │                                              │
    │─ POST /media/:id/confirm ─▶ API marks ready  │
```

### Why presigned URLs rather than proxying through the API

The file goes browser → MinIO directly. The API only issues a short-lived,
scoped permission to upload.

If the API proxied the bytes, every upload would occupy a Node process for the
length of the transfer. A handful of members uploading event posters on a slow
campus connection would starve the API of workers, and the whole site would
appear down. Presigned URLs keep the API doing what it is good at: decisions,
not data transfer.

### The `MediaAsset` record

The database tracks metadata; MinIO holds bytes. The record is created _before_
the upload and confirmed after, so an abandoned upload is a row marked
incomplete — not an orphaned file nobody can account for.

```
id, key, filename, mimeType, sizeBytes, width, height,
uploadedById, status (PENDING | READY), createdAt
```

## Security rules for when we build it

These are not optional. File upload is one of the most reliably exploited
features in any web application.

1. **Allowlist MIME types**, never blocklist. `jpeg, png, webp, gif, pdf`. A
   blocklist is a list of the attacks someone has already thought of.
2. **Verify actual file content**, not the extension or the client-supplied
   `Content-Type`. Both are attacker-controlled. Check magic bytes.
3. **Enforce a size limit** in the presigned URL itself, so it is enforced by
   MinIO rather than by our trust in the client.
4. **Never serve user uploads from the same origin as the CMS.** An uploaded
   HTML or SVG file served from the CMS origin runs with the CMS's cookies. Use
   a separate hostname.
5. **Generate the storage key server-side.** A client-supplied path is a path
   traversal waiting to happen.
6. **Uploading requires `media:upload`.** Deleting requires `media:delete`.
7. **Strip EXIF from photos.** Phone photos carry GPS coordinates. Publishing a
   member's photo should not publish where they took it.

## Until Phase 4

Use static files in `apps/web/public/` for images that are part of the design,
and placeholder URLs for content images. Nothing you write now should assume a
particular storage backend — go through a feature's `api/` module, as everything
else does.
