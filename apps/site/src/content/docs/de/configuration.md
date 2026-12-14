---
title: Konfiguration
description: Jede Umgebungsvariable, jeder Port, jeder Einhängepunkt und jede Scan-Option, mit Standardwert und Zweck.
---

## Umgebungsvariablen

| Variable              | Standard                                 | Zweck                                                                                    |
| --------------------- | ---------------------------------------- | ---------------------------------------------------------------------------------------- |
| `MISH_DATA_DIR`       | `./data`                                 | Katalog, Snapshots und Journal                                                           |
| `MISH_BIND`           | `127.0.0.1:9543`                         | Bind-Adresse des Servers; außerhalb von Loopback ist ein Token erforderlich              |
| `MISH_AUTH_TOKEN`     | —                                        | Von der API verlangtes Bearer-Token (erforderlich für Binds außerhalb von Loopback)      |
| `MISH_ALLOWED_HOSTS`  | `localhost,127.0.0.1,[::1]`              | Akzeptierte `Host`-Header (Schutz vor DNS-Rebinding)                                     |
| `MISH_TRUST_PROXY`    | `false`                                  | `X-Forwarded-Host`/`X-Forwarded-For` von einem Reverse Proxy vertrauen                   |
| `MISH_MAX_SSE`        | `32`                                     | Maximale Anzahl gleichzeitiger SSE-Fortschrittsstreams                                   |
| `MISH_MAX_BODY_BYTES` | `1048576`                                | Maximale Größe des JSON-Anfragekörpers                                                   |
| `MISH_DOCS_URL`       | Fehlerseite auf GitHub                   | Basis- oder Seiten-URL der Doku für den `docs`-Link in Fehlern (`/errors/#<code>`)       |
| `MISH_CORE_SOCKET`    | `/tmp/mish.sock`                         | Unix-Socket für den Kern-Daemon                                                          |
| `MISH_CORE_BIN`       | —                                        | Pfad zur `mish`-Binärdatei, die der Server überwacht                                     |
| `MISH_ROOTS`          | —                                        | Kanonische Allowlist scanbarer Startpfade (kommagetrennt); leer lehnt alle Scans ab      |
| `MISH_DOCKER`         | `false`                                  | Docker-Integration aktivieren (steuert auch den Collector im Kern)                       |
| `MISH_WEB_DIR`        | —                                        | Ordner mit den gebauten SPA-Dateien, die ausgeliefert werden                             |
| `MISH_DOCKER_SOCKET`  | `$DOCKER_HOST` oder `/var/run/docker.sock` | Docker-Endpunkt (`unix://`, `tcp://`)                                                    |
| `DOCKER_HOST`         | —                                        | Docker-Endpunkt, wenn `MISH_DOCKER_SOCKET` nicht gesetzt ist                             |

Compose liest außerdem `MISH_PUBLISH_ADDR` (Standard `127.0.0.1`), `MISH_PORT` und
`MISH_SITE_PORT`.

## Authentifizierung

Setzen Sie `MISH_AUTH_TOKEN` und senden Sie `Authorization: Bearer <token>` bei jeder API-Anfrage
außer `/api/v1/health`. Der Web-Client fragt das Token einmal pro Tab ab und speichert es in
`sessionStorage`; es landet nie in einer URL. Hat ein Bind außerhalb von Loopback kein Token, erzeugt
der Server eines und schreibt es nach `<dataDir>/auth-token` (Modus `0600`). Alternativ kann ein
Reverse Proxy eine eigene Authentifizierung übernehmen.

## Scan-Optionen

`incremental`, `oneFileSystem` (Standard true), `followSymlinks`, `exclusions` (gitignore-Globs),
`ignoreFiles`, `threads`, `allocated` (Standard true).

Server und Kern setzen Grenzen durch: höchstens 32 Startpfade, 128 Ausschlüsse, 4 gleichzeitige
Scans, 10k Abfrageergebnisse, Tiefe 32 und eine Exportgrenze von 100k.

## Snapshots und GC

Jeder Scan erzeugt einen unveränderlichen Snapshot. `snapshots gc --keep N` (oder `POST /api/v1/gc`)
löscht abgeschlossene Snapshots jenseits der N neuesten. Datensicherung = `blocks/` (falls
vorhanden), `snapshots/` und `catalog.db` kopieren.
