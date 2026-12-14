---
title: API HTTP
description: L’API REST/SSE exposée par le serveur, chemin de base /api/v1.
---

Tous les points de terminaison sont en lecture seule, sauf la création et l’annulation d’analyses et le nettoyage (GC) des instantanés.

Quand `MISH_AUTH_TOKEN` est défini, envoyez `Authorization: Bearer <token>` sur chaque point de
terminaison sauf `/api/v1/health`. Les requêtes non sûres exigent `Content-Type: application/json`,
un `Origin`/`Sec-Fetch-Site` de même origine et un `Host` valide. `DELETE /api/v1/scans/:id` et
`POST /api/v1/gc` suppriment des instantanés de l’application ; protégez l’API en conséquence. Les
points de terminaison Docker renvoient 404 quand `MISH_DOCKER=false`.

Les échecs renvoient `{ "error": "<code>", "message": "<what happened>", "docs": "<link>" }`. Le code
est stable, le message nomme la valeur en cause et le lien `docs` pointe vers [Erreurs](/fr/errors/).

## Base

```
GET  /api/v1/health
GET  /api/v1/version
GET  /api/v1/config
GET  /api/v1/host/mounts
GET  /api/v1/host/drives
```

## Analyses

```
GET    /api/v1/scans
POST   /api/v1/scans                 # { roots: string[], options?: {...} }
GET    /api/v1/scans/:id
DELETE /api/v1/scans/:id
POST   /api/v1/scans/:id/cancel
GET    /api/v1/scans/:id/progress    # JSON, or SSE with Accept: text/event-stream
```

## Arborescence et requêtes

```
GET /api/v1/scans/:id/children/:nodeId?sort=size&limit=&offset=
GET /api/v1/scans/:id/tiles?scope=&depth=&color=ext|size
GET /api/v1/scans/:id/tree?scope=&depth=&limit=
GET /api/v1/scans/:id/top?n=&kind=&metric=
GET /api/v1/scans/:id/extensions
GET /api/v1/scans/:id/histogram?dim=ext|age|owner|size&scope=
GET /api/v1/scans/:id/owners
GET /api/v1/scans/:id/age
GET /api/v1/scans/:id/search?q=&ext=&kind=&size_min=&size_max=&limit=
GET /api/v1/scans/:id/duplicates?mode=name+size|name+size+mtime&limit=
GET /api/v1/scans/:id/diff/:otherId
GET /api/v1/scans/:id/export?format=csv|json&scope=
```

## Docker (lecture seule)

```
GET /api/v1/docker/status
GET /api/v1/docker/containers
GET /api/v1/docker/mounts
GET /api/v1/docker/stats
```

## Maintenance

```
POST /api/v1/gc        # { keep: number } — delete completed snapshots beyond the newest N
```

Les types échangés sont en camelCase et reflètent `packages/api-types`.
