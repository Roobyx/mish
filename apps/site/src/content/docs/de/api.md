---
title: HTTP-API
description: Die REST/SSE-API des Servers, Basispfad /api/v1.
---

Alle Endpunkte sind schreibgeschützt, mit Ausnahme von Scan-Erstellung, Abbruch und Snapshot-GC.

Ist `MISH_AUTH_TOKEN` gesetzt, senden Sie `Authorization: Bearer <token>` an jeden Endpunkt außer
`/api/v1/health`. Unsichere Anfragen erfordern `Content-Type: application/json`, ein
Same-Origin-`Origin`/`Sec-Fetch-Site` und einen gültigen `Host`. `DELETE /api/v1/scans/:id` und
`POST /api/v1/gc` löschen Snapshots der Anwendung; schützen Sie die API entsprechend.
Docker-Endpunkte liefern 404, wenn `MISH_DOCKER=false` gesetzt ist.

Fehler liefern `{ "error": "<code>", "message": "<what happened>", "docs": "<link>" }`. Der Code ist
stabil, die Meldung nennt den fehlerhaften Wert, und der Doku-Link verweist auf [Fehler](/de/errors/).

## Kern

```
GET  /api/v1/health
GET  /api/v1/version
GET  /api/v1/config
GET  /api/v1/host/mounts
GET  /api/v1/host/drives
```

## Scans

```
GET    /api/v1/scans
POST   /api/v1/scans                 # { roots: string[], options?: {...} }
GET    /api/v1/scans/:id
DELETE /api/v1/scans/:id
POST   /api/v1/scans/:id/cancel
GET    /api/v1/scans/:id/progress    # JSON, or SSE with Accept: text/event-stream
```

## Baum und Abfragen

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

## Docker (schreibgeschützt)

```
GET /api/v1/docker/status
GET /api/v1/docker/containers
GET /api/v1/docker/mounts
GET /api/v1/docker/stats
```

## Wartung

```
POST /api/v1/gc        # { keep: number } — delete completed snapshots beyond the newest N
```

Die Wire-Typen sind in camelCase und spiegeln `packages/api-types`.
