---
title: HTTP API
description: सर्वर द्वारा उपलब्ध REST/SSE API, बेस पाथ /api/v1।
---

स्कैन बनाने, रद्द करने और स्नैपशॉट GC को छोड़कर सभी एंडपॉइंट रीड-ओनली हैं।

जब `MISH_AUTH_TOKEN` सेट हो, तो `/api/v1/health` को छोड़कर हर एंडपॉइंट पर `Authorization: Bearer <token>`
भेजें। असुरक्षित अनुरोधों के लिए `Content-Type: application/json`, same-origin
`Origin`/`Sec-Fetch-Site`, और एक मान्य `Host` ज़रूरी है। `DELETE /api/v1/scans/:id` और `POST /api/v1/gc`
ऐप्लिकेशन के स्नैपशॉट हटाते हैं; API को उसी हिसाब से सुरक्षित रखें। `MISH_DOCKER=false` होने पर Docker
एंडपॉइंट 404 लौटाते हैं।

विफलता पर `{ "error": "<code>", "message": "<what happened>", "docs": "<link>" }` लौटता है। कोड
स्थिर रहता है, संदेश में गड़बड़ मान का नाम होता है, और docs लिंक [त्रुटियाँ](/hi/errors/) की ओर ले जाता है।

## कोर

```
GET  /api/v1/health
GET  /api/v1/version
GET  /api/v1/config
GET  /api/v1/host/mounts
GET  /api/v1/host/drives
```

## स्कैन

```
GET    /api/v1/scans
POST   /api/v1/scans                 # { roots: string[], options?: {...} }
GET    /api/v1/scans/:id
DELETE /api/v1/scans/:id
POST   /api/v1/scans/:id/cancel
GET    /api/v1/scans/:id/progress    # JSON, or SSE with Accept: text/event-stream
```

## ट्री और क्वेरी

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

## Docker (रीड-ओनली)

```
GET /api/v1/docker/status
GET /api/v1/docker/containers
GET /api/v1/docker/mounts
GET /api/v1/docker/stats
```

## रखरखाव

```
POST /api/v1/gc        # { keep: number } — delete completed snapshots beyond the newest N
```

वायर टाइप camelCase में हैं और `packages/api-types` से मेल खाते हैं।
