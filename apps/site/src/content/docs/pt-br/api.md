---
title: API HTTP
description: A API REST/SSE exposta pelo servidor, caminho base /api/v1.
---

Todos os endpoints são somente leitura, exceto a criação e o cancelamento de varreduras e a coleta de lixo (GC) de instantâneos.

Quando `MISH_AUTH_TOKEN` estiver definido, envie `Authorization: Bearer <token>` em todos os endpoints, exceto
`/api/v1/health`. Requisições não seguras exigem `Content-Type: application/json`, um `Origin`/`Sec-Fetch-Site`
de mesma origem e um `Host` válido. `DELETE /api/v1/scans/:id` e `POST /api/v1/gc`
excluem instantâneos do aplicativo; proteja a API de acordo. Os endpoints do Docker retornam 404 quando
`MISH_DOCKER=false`.

Falhas retornam `{ "error": "<code>", "message": "<what happened>", "docs": "<link>" }`. O código é
estável, a mensagem cita o valor problemático e o link de documentação aponta para [Erros](/pt-br/errors/).

## Núcleo

```
GET  /api/v1/health
GET  /api/v1/version
GET  /api/v1/config
GET  /api/v1/host/mounts
GET  /api/v1/host/drives
```

## Varreduras

```
GET    /api/v1/scans
POST   /api/v1/scans                 # { roots: string[], options?: {...} }
GET    /api/v1/scans/:id
DELETE /api/v1/scans/:id
POST   /api/v1/scans/:id/cancel
GET    /api/v1/scans/:id/progress    # JSON, or SSE with Accept: text/event-stream
```

## Árvore e consultas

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

## Docker (somente leitura)

```
GET /api/v1/docker/status
GET /api/v1/docker/containers
GET /api/v1/docker/mounts
GET /api/v1/docker/stats
```

## Manutenção

```
POST /api/v1/gc        # { keep: number } — delete completed snapshots beyond the newest N
```

Os tipos de transmissão usam camelCase e espelham `packages/api-types`.
