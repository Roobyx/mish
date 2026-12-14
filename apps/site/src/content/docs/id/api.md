---
title: HTTP API
description: REST/SSE API yang disediakan server, dengan base path /api/v1.
---

Semua endpoint bersifat hanya-baca kecuali pembuatan pemindaian, pembatalan, dan GC snapshot.

Jika `MISH_AUTH_TOKEN` diatur, kirim `Authorization: Bearer <token>` di setiap endpoint kecuali
`/api/v1/health`. Permintaan tidak aman mewajibkan `Content-Type: application/json`,
`Origin`/`Sec-Fetch-Site` dari origin yang sama, dan `Host` yang valid. `DELETE /api/v1/scans/:id` dan
`POST /api/v1/gc` menghapus snapshot aplikasi; lindungi API sebagaimana mestinya. Endpoint Docker
mengembalikan 404 jika `MISH_DOCKER=false`.

Kegagalan mengembalikan `{ "error": "<code>", "message": "<what happened>", "docs": "<link>" }`. Kodenya
stabil, pesannya menyebut nilai yang bermasalah, dan tautan docs mengarah ke [Kesalahan](/id/errors/).

## Core

```
GET  /api/v1/health
GET  /api/v1/version
GET  /api/v1/config
GET  /api/v1/host/mounts
GET  /api/v1/host/drives
```

## Pemindaian

```
GET    /api/v1/scans
POST   /api/v1/scans                 # { roots: string[], options?: {...} }
GET    /api/v1/scans/:id
DELETE /api/v1/scans/:id
POST   /api/v1/scans/:id/cancel
GET    /api/v1/scans/:id/progress    # JSON, or SSE with Accept: text/event-stream
```

## Pohon dan kueri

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

## Docker (hanya-baca)

```
GET /api/v1/docker/status
GET /api/v1/docker/containers
GET /api/v1/docker/mounts
GET /api/v1/docker/stats
```

## Pemeliharaan

```
POST /api/v1/gc        # { keep: number } — delete completed snapshots beyond the newest N
```

Tipe data wire menggunakan camelCase dan mencerminkan `packages/api-types`.
