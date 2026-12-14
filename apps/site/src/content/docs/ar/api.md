---
title: HTTP API
description: واجهة REST/SSE API التي يوفرها الخادم، بالمسار الأساسي /api/v1.
---

كل نقاط النهاية للقراءة فقط، باستثناء إنشاء عمليات الفحص وإلغائها وجمع البيانات المهملة للقطات.

عند ضبط `MISH_AUTH_TOKEN`، أرسل `Authorization: Bearer <token>` مع كل نقطة نهاية باستثناء
`/api/v1/health`. تتطلب الطلبات غير الآمنة `Content-Type: application/json`، و
`Origin`/`Sec-Fetch-Site` من الأصل نفسه، و`Host` صالحًا. يحذف `DELETE /api/v1/scans/:id` و`POST /api/v1/gc`
لقطات التطبيق؛ فاحمِ API تبعًا لذلك. تُرجع نقاط نهاية Docker الرمز 404 عند
`MISH_DOCKER=false`.

تُرجع حالات الإخفاق `{ "error": "<code>", "message": "<what happened>", "docs": "<link>" }`. الرمز
ثابت، والرسالة تسمّي القيمة المسببة للمشكلة، ورابط التوثيق يشير إلى [الأخطاء](/ar/errors/).

## الأساسيات

```
GET  /api/v1/health
GET  /api/v1/version
GET  /api/v1/config
GET  /api/v1/host/mounts
GET  /api/v1/host/drives
```

## عمليات الفحص

```
GET    /api/v1/scans
POST   /api/v1/scans                 # { roots: string[], options?: {...} }
GET    /api/v1/scans/:id
DELETE /api/v1/scans/:id
POST   /api/v1/scans/:id/cancel
GET    /api/v1/scans/:id/progress    # JSON, or SSE with Accept: text/event-stream
```

## الشجرة والاستعلامات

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

## Docker (للقراءة فقط)

```
GET /api/v1/docker/status
GET /api/v1/docker/containers
GET /api/v1/docker/mounts
GET /api/v1/docker/stats
```

## الصيانة

```
POST /api/v1/gc        # { keep: number } — delete completed snapshots beyond the newest N
```

أنواع البيانات المنقولة بصيغة camelCase وتطابق `packages/api-types`.
