---
title: HTTP API
description: サーバーが公開する REST/SSE API。ベースパスは /api/v1 です。
---

スキャンの作成、キャンセル、スナップショットの GC を除き、すべてのエンドポイントは読み取り専用です。

`MISH_AUTH_TOKEN` を設定している場合は、`/api/v1/health` を除くすべてのエンドポイントで `Authorization: Bearer <token>` を送ってください。安全でない要求には、`Content-Type: application/json`、同一オリジンの `Origin`/`Sec-Fetch-Site`、有効な `Host` が必要です。`DELETE /api/v1/scans/:id` と `POST /api/v1/gc` はアプリケーションのスナップショットを削除するため、API を適切に保護してください。`MISH_DOCKER=false` のとき、Docker のエンドポイントは 404 を返します。

失敗時は `{ "error": "<code>", "message": "<what happened>", "docs": "<link>" }` を返します。コードは安定しており、メッセージは問題のある値を示し、docs のリンクは [エラー](/ja/errors/) を指します。

## コア

```
GET  /api/v1/health
GET  /api/v1/version
GET  /api/v1/config
GET  /api/v1/host/mounts
GET  /api/v1/host/drives
```

## スキャン

```
GET    /api/v1/scans
POST   /api/v1/scans                 # { roots: string[], options?: {...} }
GET    /api/v1/scans/:id
DELETE /api/v1/scans/:id
POST   /api/v1/scans/:id/cancel
GET    /api/v1/scans/:id/progress    # JSON, or SSE with Accept: text/event-stream
```

## ツリーとクエリ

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

## Docker（読み取り専用）

```
GET /api/v1/docker/status
GET /api/v1/docker/containers
GET /api/v1/docker/mounts
GET /api/v1/docker/stats
```

## メンテナンス

```
POST /api/v1/gc        # { keep: number } — delete completed snapshots beyond the newest N
```

ワイヤー型は camelCase で、`packages/api-types` と対応しています。
