---
title: HTTP API
description: سرور کی فراہم کردہ REST/SSE API، بنیادی پاتھ /api/v1۔
---

اسکین بنانے، منسوخ کرنے اور اسنیپ شاٹ GC کے علاوہ تمام اینڈ پوائنٹس صرف پڑھنے کے لیے ہیں۔

جب `MISH_AUTH_TOKEN` سیٹ ہو تو `/api/v1/health` کے سوا ہر اینڈ پوائنٹ پر `Authorization: Bearer <token>` بھیجیں۔
غیر محفوظ درخواستوں کے لیے `Content-Type: application/json`، ہم اصل (same-origin)
`Origin`/`Sec-Fetch-Site`، اور درست `Host` ضروری ہیں۔ `DELETE /api/v1/scans/:id` اور `POST /api/v1/gc`
ایپلیکیشن کے اسنیپ شاٹس حذف کرتے ہیں؛ اسی حساب سے API کی حفاظت کریں۔ جب `MISH_DOCKER=false` ہو تو
Docker اینڈ پوائنٹس 404 لوٹاتے ہیں۔

ناکامی پر `{ "error": "<code>", "message": "<what happened>", "docs": "<link>" }` لوٹایا جاتا ہے۔ کوڈ
مستحکم ہوتا ہے، پیغام میں غلط قدر کا نام ہوتا ہے، اور docs لنک [غلطیاں](/ur/errors/) کی طرف جاتا ہے۔

## کور

```
GET  /api/v1/health
GET  /api/v1/version
GET  /api/v1/config
GET  /api/v1/host/mounts
GET  /api/v1/host/drives
```

## اسکینز

```
GET    /api/v1/scans
POST   /api/v1/scans                 # { roots: string[], options?: {...} }
GET    /api/v1/scans/:id
DELETE /api/v1/scans/:id
POST   /api/v1/scans/:id/cancel
GET    /api/v1/scans/:id/progress    # JSON, or SSE with Accept: text/event-stream
```

## ٹری اور کوئریز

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

## Docker (صرف پڑھنے کے لیے)

```
GET /api/v1/docker/status
GET /api/v1/docker/containers
GET /api/v1/docker/mounts
GET /api/v1/docker/stats
```

## دیکھ بھال

```
POST /api/v1/gc        # { keep: number } — delete completed snapshots beyond the newest N
```

وائر ٹائپس camelCase میں ہیں اور `packages/api-types` کا عکس ہیں۔
