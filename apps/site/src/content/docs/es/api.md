---
title: API HTTP
description: La API REST/SSE que expone el servidor, con ruta base /api/v1.
---

Todos los endpoints son de solo lectura, excepto la creación y cancelación de escaneos y la
recolección de elementos no utilizados (GC) de instantáneas.

Cuando `MISH_AUTH_TOKEN` está definido, envíe `Authorization: Bearer <token>` en todos los endpoints
excepto `/api/v1/health`. Las solicitudes no seguras requieren `Content-Type: application/json`, un
`Origin`/`Sec-Fetch-Site` del mismo origen y un `Host` válido. `DELETE /api/v1/scans/:id` y
`POST /api/v1/gc` eliminan instantáneas de la aplicación; proteja la API en consecuencia. Los
endpoints de Docker devuelven 404 cuando `MISH_DOCKER=false`.

Los errores devuelven `{ "error": "<code>", "message": "<what happened>", "docs": "<link>" }`. El
código es estable, el mensaje nombra el valor problemático y el enlace de documentación apunta a
[Errores](/es/errors/).

## Núcleo

```
GET  /api/v1/health
GET  /api/v1/version
GET  /api/v1/config
GET  /api/v1/host/mounts
GET  /api/v1/host/drives
```

## Escaneos

```
GET    /api/v1/scans
POST   /api/v1/scans                 # { roots: string[], options?: {...} }
GET    /api/v1/scans/:id
DELETE /api/v1/scans/:id
POST   /api/v1/scans/:id/cancel
GET    /api/v1/scans/:id/progress    # JSON, or SSE with Accept: text/event-stream
```

## Árbol y consultas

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

## Docker (solo lectura)

```
GET /api/v1/docker/status
GET /api/v1/docker/containers
GET /api/v1/docker/mounts
GET /api/v1/docker/stats
```

## Mantenimiento

```
POST /api/v1/gc        # { keep: number } — delete completed snapshots beyond the newest N
```

Los tipos de transferencia usan camelCase y replican `packages/api-types`.
