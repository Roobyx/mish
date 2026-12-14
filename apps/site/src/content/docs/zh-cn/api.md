---
title: HTTP API
description: 服务器提供的 REST/SSE API，基础路径为 /api/v1。
---

除了创建扫描、取消扫描和快照垃圾回收之外，所有端点都是只读的。

设置了 `MISH_AUTH_TOKEN` 时，除 `/api/v1/health` 外的每个端点都要发送 `Authorization: Bearer <token>`。不安全的请求需要
`Content-Type: application/json`、同源的 `Origin`/`Sec-Fetch-Site`，以及有效的 `Host`。`DELETE /api/v1/scans/:id` 和
`POST /api/v1/gc` 会删除应用快照；请相应地保护好 API。当 `MISH_DOCKER=false` 时，Docker 端点返回 404。

失败时返回 `{ "error": "<code>", "message": "<what happened>", "docs": "<link>" }`。错误代码是稳定的，消息会指出有问题的值，docs
链接指向[错误](/zh-cn/errors/)。

## 核心

```
GET  /api/v1/health
GET  /api/v1/version
GET  /api/v1/config
GET  /api/v1/host/mounts
GET  /api/v1/host/drives
```

## 扫描

```
GET    /api/v1/scans
POST   /api/v1/scans                 # { roots: string[], options?: {...} }
GET    /api/v1/scans/:id
DELETE /api/v1/scans/:id
POST   /api/v1/scans/:id/cancel
GET    /api/v1/scans/:id/progress    # JSON, or SSE with Accept: text/event-stream
```

## 目录树和查询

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

## Docker（只读）

```
GET /api/v1/docker/status
GET /api/v1/docker/containers
GET /api/v1/docker/mounts
GET /api/v1/docker/stats
```

## 维护

```
POST /api/v1/gc        # { keep: number } — delete completed snapshots beyond the newest N
```

传输类型使用 camelCase，与 `packages/api-types` 保持一致。
