---
title: Installation
description: Docker Compose, Portainer und Betrieb aus dem Quellcode.
---

## Docker Compose (empfohlen)

```bash
git clone https://github.com/Roobyx/mish
cd mish
docker compose up -d --build
```

| Dienst                | Port   | Zweck                                                                        |
| --------------------- | ------ | ---------------------------------------------------------------------------- |
| `mish`                | `9543` | API + Web-Client (enthält den Rust-Kern)                                     |
| `mish-site`           | `3300` | Landingpage + Doku (kanonisch 3000; überschreibbar mit `MISH_SITE_PORT`)     |
| `docker-socket-proxy` | —      | Docker-API-Zugriff nur mit GET (optional, nur für die Docker-Ansichten)      |

Die Dateisysteme des Hosts werden per Bind-Mount schreibgeschützt eingehängt, die App läuft als
unprivilegierter Benutzer mit nur `CAP_DAC_READ_SEARCH` und hängt `docker.sock` nie direkt ein. Der
App-Port wird standardmäßig auf Loopback veröffentlicht. Der Container bindet an `0.0.0.0:9543`,
damit Docker den Port weiterleiten kann; ist kein `MISH_AUTH_TOKEN` gesetzt, wird ein Token in
`/data/auth-token` erzeugt. Lesen Sie es mit `docker compose exec mish cat /data/auth-token`.

`docker-socket-proxy` und `mish-site` sind optional. Der Proxy versorgt nur die Docker-Ansichten.
Um ihn wegzulassen, entfernen Sie den Dienst, setzen `MISH_DOCKER=false` und entfernen `DOCKER_HOST`
und `depends_on` aus `mish`. Unter Rootless Podman oder Docker gibt es kein `/var/run/docker.sock`,
daher sind die Docker-Ansichten dort ohnehin nicht verfügbar. `mish-site` liefert nur diese Doku aus.

Für Zugriff im LAN setzen Sie `MISH_PUBLISH_ADDR=0.0.0.0`, `MISH_BIND=0.0.0.0:9543`, ein starkes
`MISH_AUTH_TOKEN` und `MISH_ALLOWED_HOSTS`; siehe [Sicherheit](/de/security/).

## Portainer

Verwenden Sie `deploy/compose/portainer-stack.yml`: **Stacks → Add stack → einfügen/hochladen →
Umgebungsvariablen setzen → Deploy**. In `deploy/compose/.env.example` finden Sie `MISH_PORT`,
`MISH_SITE_PORT`, `HOST_MOUNT`, `MISH_ROOTS`, `MISH_AUTH_TOKEN`, `MISH_ALLOWED_HOSTS` und
`DOCKER_HOST`.

## CLI-Binärdatei

Jedes [GitHub-Release](https://github.com/Roobyx/mish/releases/latest) enthält statische
Linux-Binärdateien (musl) für `amd64` und `arm64` mit `.sha256`-Prüfsummen: derselbe Build, den
auch das Docker-Image ausführt. Laden Sie `mish-<version>-linux-<arch>.tar.gz` herunter, prüfen Sie
es mit `sha256sum -c`, entpacken Sie es und legen Sie `mish` in Ihren `PATH`. Die Binärdatei führt
Scans, die TUI und den Daemon eigenständig aus; siehe [CLI](/de/cli/).

Die Binärdatei liefert keine Web-UI aus. Dafür siehe [Ohne Container](#ohne-container).

## Ohne Container

Die Web-UI auf Port 9543 besteht aus dem Bun-API-Server und dem gebauten Web-Client; der Server
überwacht den `mish`-Daemon. Releases nach 1.21.3 enthalten beides als
`mish-web-<version>.tar.gz` (`server/`, `web/` und `package.json`; ein Archiv für alle
Architekturen). Entpacken Sie es, installieren Sie [Bun](https://bun.sh) und starten Sie den Server:

```bash
mkdir -p /opt/mish && tar -xzf mish-web-<version>.tar.gz -C /opt/mish --strip-components=1
MISH_DATA_DIR=/var/lib/mish \
MISH_ROOTS=/ \
MISH_CORE_BIN=/usr/local/bin/mish \
MISH_CORE_SOCKET=/tmp/mish.sock \
MISH_WEB_DIR=/opt/mish/web \
bun run /opt/mish/server/index.js
```

Ohne `MISH_WEB_DIR` beantwortet der Server API-Anfragen, liefert aber keine UI aus. Die README
enthält eine systemd-Unit und eine Liste zur Fehlerbehebung.

## Aus dem Quellcode

```bash
# Rust core + CLI
cargo build --workspace --release

# TypeScript (Bun workspaces)
bun install
bun run --filter '*' build
```

Starten Sie den Kern-Daemon und den Server:

```bash
mish daemon --socket /tmp/mish.sock --data-dir ./data
MISH_ROOTS=/var/data \
MISH_DATA_DIR="$PWD/data" \
MISH_AUTH_TOKEN="$(openssl rand -hex 32)" \
MISH_CORE_SOCKET=/tmp/mish.sock \
MISH_WEB_DIR="$PWD/apps/web/dist" \
bun run --filter '@mish/server' start
```

`MISH_ROOTS` ist erforderlich: Ohne diese Variable lehnt der Daemon jeden Scan ab. Bindet der Server
an eine Adresse außerhalb von Loopback, benötigt er außerdem `MISH_AUTH_TOKEN`. `MISH_WEB_DIR` sorgt
für die Auslieferung der Web-UI; ohne diese Variable ist nur die API verfügbar.

## Berechtigungen

Der Kern benötigt umfassenden **Lese**zugriff auf das gescannte Dateisystem. Führen Sie ihn
vorzugsweise als unprivilegierten Benutzer mit `CAP_DAC_READ_SEARCH` statt als root aus. Die
Docker-Integration benötigt zusätzlich Zugriff auf die Docker-API; verwenden Sie dafür den
Socket-Proxy, der nur GET erlaubt.
