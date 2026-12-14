---
title: HTTP API
description: সার্ভারের দেওয়া REST/SSE API, বেস পাথ /api/v1।
---

স্ক্যান তৈরি, বাতিল এবং স্ন্যাপশট GC ছাড়া সব এন্ডপয়েন্ট রিড-অনলি।

`MISH_AUTH_TOKEN` সেট করা থাকলে `/api/v1/health` ছাড়া প্রতিটি এন্ডপয়েন্টে `Authorization: Bearer <token>`
পাঠান। অনিরাপদ রিকোয়েস্টের জন্য দরকার `Content-Type: application/json`, একই-অরিজিনের
`Origin`/`Sec-Fetch-Site` এবং একটি বৈধ `Host`। `DELETE /api/v1/scans/:id` এবং `POST /api/v1/gc`
অ্যাপ্লিকেশনের স্ন্যাপশট মুছে দেয়; সেই অনুযায়ী API সুরক্ষিত রাখুন। `MISH_DOCKER=false` হলে Docker
এন্ডপয়েন্টগুলো 404 ফেরত দেয়।

ব্যর্থ হলে ফেরত আসে `{ "error": "<code>", "message": "<what happened>", "docs": "<link>" }`। কোডটি
স্থির, মেসেজে সমস্যাযুক্ত মানটির নাম থাকে, আর docs লিংকটি [ত্রুটি](/bn/errors/) পেজে নিয়ে যায়।

## কোর

```
GET  /api/v1/health
GET  /api/v1/version
GET  /api/v1/config
GET  /api/v1/host/mounts
GET  /api/v1/host/drives
```

## স্ক্যান

```
GET    /api/v1/scans
POST   /api/v1/scans                 # { roots: string[], options?: {...} }
GET    /api/v1/scans/:id
DELETE /api/v1/scans/:id
POST   /api/v1/scans/:id/cancel
GET    /api/v1/scans/:id/progress    # JSON, or SSE with Accept: text/event-stream
```

## ট্রি ও কোয়েরি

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

## Docker (রিড-অনলি)

```
GET /api/v1/docker/status
GET /api/v1/docker/containers
GET /api/v1/docker/mounts
GET /api/v1/docker/stats
```

## রক্ষণাবেক্ষণ

```
POST /api/v1/gc        # { keep: number } — delete completed snapshots beyond the newest N
```

ওয়্যার টাইপগুলো camelCase এবং `packages/api-types`-এর প্রতিরূপ।
