<div align="center">

<img src="apps/site/src/assets/logo.svg" width="72" alt="mish logo">

# mish

**Where did the disk space go?**

Scan a filesystem once, then explore it as an interactive treemap in your browser.
Read-only, Docker-aware, JSON-first, and built for servers.

[![License: GPL-3.0-or-later](https://img.shields.io/badge/license-GPL--3.0--or--later-blue?style=flat-square)](LICENSE)
[![Version](https://img.shields.io/github/package-json/v/Roobyx/mish?style=flat-square)](CHANGELOG.md)
[![Platform](https://img.shields.io/badge/platform-Linux%20%7C%20macOS%20%7C%20Windows-lightgrey?style=flat-square)](#requirements)
[![Docker Compose](https://img.shields.io/badge/docker-compose-2496ED?style=flat-square&logo=docker&logoColor=white)](#quick-start)
[![Languages: 13](https://img.shields.io/badge/languages-13-8A2BE2?style=flat-square&logo=googletranslate&logoColor=white)](#languages)
[![Translations welcome](https://img.shields.io/badge/translations-welcome-brightgreen?style=flat-square)](CONTRIBUTING.md#translations)
[![No telemetry](https://img.shields.io/badge/telemetry-none-success?style=flat-square)](#security-model)
[![GitHub stars](https://img.shields.io/github/stars/Roobyx/mish?style=flat-square&logo=github)](https://github.com/Roobyx/mish/stargazers)

</div>

<img src="apps/site/public/og.png" alt="mish — where did the disk space go? A sample snapshot treemap of a 670.6 GB filesystem" width="100%">

mish is a headless disk-space analyzer for the machines you do not sit in front of. A Rust
scanner walks the tree in pre-order and streams fixed-size node records to disk, so memory tracks
depth rather than file count. The result is an immutable snapshot that a small daemon serves over a
Unix socket and a Svelte web client renders as a treemap, sunburst, icicle, bubble chart or ranked
list. Folder totals are one column read, not a recursive query — and nothing in the scanned tree is
ever written to.

It is the WinDirStat experience for a server, without the desktop session, and without
Diskover's Elasticsearch-shaped RAM bill.

## Contents

- [Why mish](#why-mish)
- [Screenshots](#screenshots)
- [Features](#features)
- [Languages](#languages)
- [Quick start](#quick-start)
- [Configuration](#configuration)
- [CLI](#cli)
- [Architecture](#architecture)
- [Docker integration](#docker-integration)
- [Security model](#security-model)
- [Development](#development)
- [Documentation](#documentation)
- [Project status](#project-status)
- [Contributing](#contributing)
- [License](#license)

## Why mish

- **Built for remote machines.** One container serves the UI, the API and the scanner. No VNC, no
  desktop app, no X forwarding.
- **Bounded memory.** The scanner keeps O(depth) state plus a hardlink set. Snapshots are flat
  columns read through `mmap`; the server never loads a tree into RAM.
- **Fast where it matters.** On Linux the scanner reuses the `statx` data a directory entry already
  carries. Everything else falls back to a portable path.
- **Safe by construction.** Scanned files are opened read-only. Docker is reached through a GET-only
  socket proxy. There is no delete, move or chmod anywhere in the product.
- **Scriptable first.** Every CLI command speaks JSON, the daemon speaks versioned JSON-RPC, and the
  REST API mirrors both. The web client is a consumer, not a privileged layer.

## Screenshots

| Drives | Treemap |
|---|---|
| ![Drives view showing per-filesystem usage cards](docs/screenshots/drives.png) | ![Treemap view showing squarified directory sizes](docs/screenshots/treemap.png) |

| Sunburst | Icicle |
|---|---|
| ![Sunburst view](docs/screenshots/sunburst.png) | ![Icicle view](docs/screenshots/icicle.png) |

![Bars view ranking the largest directories by size](docs/screenshots/bars.png)

> Screenshots use a synthetic demo dataset, not a real host.

## Features

**Scanning and index**

- Streaming pre-order scanner with hardlink dedup, sparse and mount flags, exclusions, and
  per-entry error reporting.
- Immutable snapshots: a manifest, fixed-size node records, concatenated names, and a subtree-size
  column. Versioned format.
- Incremental scans, one-filesystem mode, symlink following, thread control, allocated or apparent
  size.
- Scheduled scans and snapshot retention (`gc --keep N`).

**Web client**

- **Drives** dashboard: one card per host filesystem with used/free space, filesystem type, and the
  newest snapshot's size and age.
- Treemap, sunburst, icicle, bubble, ranked bars, size histogram, heatmap, and extension/age/owner
  breakdowns — all coupled to one selection.
- Drill-down with breadcrumbs, a full-snapshot tree panel, and URL-encoded view state.
- Search, duplicate candidates, snapshot diff, CSV/JSON export, and a Docker panel with live stats.
- Colour by extension or size, with labelled mount and container overlays.

**CLI, API and integration**

- JSON-first CLI, an interactive `tui`, and a UDS JSON-RPC daemon.
- REST/SSE API under `/api/v1` with camelCase wire types generated from the Rust IPC contract.
- Read-only Docker sizes, mounts and stats through a GET-only proxy.
- An agent Skill with reference docs and helper scripts in [`skills/mish/`](skills/mish/).

## Languages

![English (US)](https://img.shields.io/badge/English_%28US%29-en-blue?style=flat-square)
![English (UK)](https://img.shields.io/badge/English_%28UK%29-en--GB-blue?style=flat-square)
![Deutsch](https://img.shields.io/badge/Deutsch-de-blue?style=flat-square)
![Español](https://img.shields.io/badge/Español-es-blue?style=flat-square)
![Français](https://img.shields.io/badge/Français-fr-blue?style=flat-square)
![Português (Brasil)](https://img.shields.io/badge/Português_%28Brasil%29-pt--BR-blue?style=flat-square)
![Bahasa Indonesia](https://img.shields.io/badge/Bahasa_Indonesia-id-blue?style=flat-square)
![日本語](https://img.shields.io/badge/日本語-ja-blue?style=flat-square)
![简体中文](https://img.shields.io/badge/简体中文-zh--CN-blue?style=flat-square)
![हिन्दी](https://img.shields.io/badge/हिन्दी-hi-blue?style=flat-square)
![বাংলা](https://img.shields.io/badge/বাংলা-bn-blue?style=flat-square)
![العربية](https://img.shields.io/badge/العربية-ar_·_RTL-orange?style=flat-square)
![اردو](https://img.shields.io/badge/اردو-ur_·_RTL-orange?style=flat-square)

The web UI, the landing page and the documentation are available in 13 languages:

| Language | Code | Direction | Docs |
|---|---|---|---|
| English (US) | `en` | LTR | [English](apps/site/src/content/docs/) |
| English (UK) | `en-GB` | LTR | [en-gb](apps/site/src/content/docs/en-gb/) |
| German | `de` | LTR | [de](apps/site/src/content/docs/de/) |
| Spanish | `es` | LTR | [es](apps/site/src/content/docs/es/) |
| French | `fr` | LTR | [fr](apps/site/src/content/docs/fr/) |
| Portuguese (Brazil) | `pt-BR` | LTR | [pt-br](apps/site/src/content/docs/pt-br/) |
| Indonesian | `id` | LTR | [id](apps/site/src/content/docs/id/) |
| Japanese | `ja` | LTR | [ja](apps/site/src/content/docs/ja/) |
| Chinese (Simplified) | `zh-CN` | LTR | [zh-cn](apps/site/src/content/docs/zh-cn/) |
| Hindi | `hi` | LTR | [hi](apps/site/src/content/docs/hi/) |
| Bengali | `bn` | LTR | [bn](apps/site/src/content/docs/bn/) |
| Arabic | `ar` | RTL | [ar](apps/site/src/content/docs/ar/) |
| Urdu | `ur` | RTL | [ur](apps/site/src/content/docs/ur/) |

- **Web UI.** The language is picked from your browser settings and can be changed under
  **Settings → Language**. The choice is saved in the browser. Numbers, dates and relative times
  follow the selected language. Error messages are translated and link to the docs in the same
  language.
- **Right-to-left.** Arabic and Urdu mirror the layout. Charts keep their orientation, and file
  paths stay left-to-right.
- **Docs site.** English is served at the root, and every other language under its own prefix, for
  example `/de/` or `/pt-br/`. A page that has not been translated yet falls back to English.
- **Not translated.** The CLI, the TUI, and API and log output stay in English, so they remain
  stable for scripts.

Translation fixes and new languages are welcome. See
[Translations in `CONTRIBUTING.md`](CONTRIBUTING.md#translations).

## Quick start

Docker Compose is the supported path. Run the published images, or clone and build the Rust core,
the API server, the web client and the docs site locally. Either way the host filesystem is mounted
read-only at `/host` and Docker is reached through a GET-only socket proxy.

> [!NOTE]
> The `docker-socket-proxy` service is optional. It only feeds the Docker views (container, image
> and volume sizes, mounts and live stats); scanning and every other view work without it. To run
> without it, remove the service, set `MISH_DOCKER=false`, and remove `DOCKER_HOST` and
> `depends_on` from `mish`. The same goes for `mish-site`, which only serves the docs. On
> rootless Podman or Docker there is no `/var/run/docker.sock` to proxy, so the Docker views are
> unavailable either way. See [Docker integration](#docker-integration).

```bash
git clone https://github.com/Roobyx/mish.git
cd mish
docker compose up -d --build
```

| Service | URL | Purpose |
| --- | --- | --- |
| `mish` | <http://localhost:9543> | API + web client (bundles the Rust core) |
| `mish-site` | <http://localhost:3300> | Landing page and documentation |

The app port is published on loopback only. Because the container itself binds `0.0.0.0:9543`, the
server generates an API token on first start. Read it and paste it into the web client when asked:

```bash
docker compose exec mish cat /data/auth-token
```

Then open the Drives dashboard and scan `/host`. That path is the host root, mounted read-only.
To narrow the scope, set `HOST_MOUNT` to a specific host directory (it is always mounted at
`/host`); additional bind mounts are listed in `MISH_ROOTS` by their container paths.

### Pull the published image

Every release publishes `linux/amd64` images to GHCR, so no clone or build is needed. Save this as
`docker-compose.yml` and run `docker compose up -d`:

```yaml
services:
  mish:
    image: ghcr.io/roobyx/mish/server:${MISH_TAG:-latest}
    ports:
      - "${MISH_PUBLISH_ADDR:-127.0.0.1}:${MISH_PORT:-9543}:9543"
    environment:
      MISH_DATA_DIR: /data
      MISH_BIND: ${MISH_BIND:-0.0.0.0:9543}
      MISH_CORE_SOCKET: /run/mish/mish.sock
      MISH_ROOTS: ${MISH_ROOTS:-/host}
      MISH_HOST_ROOT: /host
      MISH_DOCKER: ${MISH_DOCKER:-true}
      MISH_AUTH_TOKEN: ${MISH_AUTH_TOKEN:-}
      MISH_ALLOWED_HOSTS: ${MISH_ALLOWED_HOSTS:-localhost,127.0.0.1}
      MISH_TRUST_PROXY: ${MISH_TRUST_PROXY:-false}
      DOCKER_HOST: tcp://docker-socket-proxy:2375
    volumes:
      - mish-data:/data
      - ${HOST_MOUNT:-/}:/host:ro
    cap_drop:
      - ALL
    cap_add:
      - DAC_READ_SEARCH
    security_opt:
      - no-new-privileges:true
    depends_on:
      - docker-socket-proxy
    healthcheck:
      test: ["CMD", "wget", "-qO-", "http://127.0.0.1:9543/api/v1/health"]
      interval: 30s
      timeout: 5s
      retries: 5
      start_period: 20s
    restart: unless-stopped

  docker-socket-proxy:
    image: tecnativa/docker-socket-proxy:v0.5.0
    environment:
      CONTAINERS: 1
      IMAGES: 1
      VOLUMES: 1
      EVENTS: 0
      POST: 0
    volumes:
      - /var/run/docker.sock:/var/run/docker.sock:ro
    restart: unless-stopped

  mish-site:
    image: ghcr.io/roobyx/mish/site:${MISH_TAG:-latest}
    ports:
      - "${MISH_SITE_PORT:-3300}:80"
    restart: unless-stopped

volumes:
  mish-data:
```

Set `HOST_MOUNT` to the host directory to expose at `/host` and `MISH_ROOTS` to the paths the API
may scan inside it. Pin `MISH_TAG` to a release tag instead of `latest` for
reproducible upgrades, and read the generated token with
`docker compose exec mish cat /data/auth-token`. The app port stays on loopback; for LAN access see
[LAN access](#lan-access). On upgrades run `docker compose pull` before `up -d`; Compose otherwise
keeps an existing local `latest`.

### Coolify

Coolify deploys the same stack from a Docker Compose resource. This variant pulls the `-path` image
(the web bundle built with `MISH_WEB_BASE=/app/`), runs as root with `DAC_OVERRIDE` so it can read
hosts whose `/mnt` is not world-readable, and trusts proxy headers. Paste it into a Compose
resource and set `HOST_MOUNT`, `MISH_ROOTS`, `MISH_AUTH_TOKEN` and `MISH_ALLOWED_HOSTS`:

```yaml
services:
  mish:
    image: ghcr.io/roobyx/mish/server:${MISH_TAG:-latest}-path
    pull_policy: always
    user: "0:0"
    ports:
      - "${MISH_PUBLISH_ADDR:-127.0.0.1}:${MISH_PORT:-9543}:9543"
    environment:
      MISH_DATA_DIR: /data
      MISH_BIND: ${MISH_BIND:-0.0.0.0:9543}
      MISH_CORE_SOCKET: /run/mish/mish.sock
      MISH_ROOTS: ${MISH_ROOTS:-/host}
      MISH_HOST_ROOT: /host
      MISH_DOCKER: ${MISH_DOCKER:-true}
      MISH_AUTH_TOKEN: ${MISH_AUTH_TOKEN:-}
      MISH_ALLOWED_HOSTS: ${MISH_ALLOWED_HOSTS:-localhost,127.0.0.1}
      MISH_TRUST_PROXY: "true"
      DOCKER_HOST: tcp://docker-socket-proxy:2375
    volumes:
      - mish-data:/data
      - ${HOST_MOUNT:-/}:/host:ro
    cap_drop:
      - ALL
    cap_add:
      - DAC_READ_SEARCH
      - DAC_OVERRIDE
    security_opt:
      - no-new-privileges:true
    depends_on:
      - docker-socket-proxy
    restart: unless-stopped

  docker-socket-proxy:
    image: tecnativa/docker-socket-proxy:v0.5.0
    environment:
      CONTAINERS: 1
      IMAGES: 1
      VOLUMES: 1
      EVENTS: 0
      POST: 0
    volumes:
      - /var/run/docker.sock:/var/run/docker.sock:ro
    restart: unless-stopped

volumes:
  mish-data:
```

The full stack, including the docs site, is [`coolify-compose.yml`](coolify-compose.yml). Coolify's
built-in proxy is not used: the app publishes host ports and an external reverse proxy routes it
under `/app/`. Set `MISH_ALLOWED_HOSTS` to the public hostname (or `*` behind a proxy that rewrites
`Host`), and keep `MISH_TRUST_PROXY=true` only when a trusted proxy sets the forwarding headers.

### Bare metal

mish runs without containers too, but the [release binary](#download-the-binary) alone is not
enough for the web UI. That binary is the Rust core: scanner, CLI, `tui` and the `daemon`. The UI on
port 9543 is served by the Bun API server, which also serves the built Svelte client and supervises
the daemon. You need [Bun](https://bun.sh), the `mish` binary, and the server and web client.

Releases after 1.21.3 attach the built server and web client as `mish-web-<version>.tar.gz`. It
runs on Bun, so one archive covers every architecture:

```bash
VERSION=1.22.0   # the same version as your binary
curl -fsSLO "https://github.com/Roobyx/mish/releases/download/v${VERSION}/mish-web-${VERSION}.tar.gz"
curl -fsSLO "https://github.com/Roobyx/mish/releases/download/v${VERSION}/mish-web-${VERSION}.tar.gz.sha256"
sha256sum -c "mish-web-${VERSION}.tar.gz.sha256"
sudo mkdir -p /opt/mish
sudo tar -xzf "mish-web-${VERSION}.tar.gz" -C /opt/mish --strip-components=1
```

The archive holds `server/` (the bundled API server, no `node_modules` needed), `web/` (the
client) and `package.json`, the same layout as `/app` in the image. For older releases, or to
build everything yourself, see [Build from source](#build-from-source) and use `apps/server/dist`
and `apps/web/dist` in place of `/opt/mish/server` and `/opt/mish/web`.

Start the server and point it at the binary. It spawns `mish daemon` itself and restarts it if it
exits:

```bash
MISH_DATA_DIR="$HOME/.local/share/mish" \
MISH_ROOTS=/ \
MISH_CORE_BIN=/usr/local/bin/mish \
MISH_CORE_SOCKET=/tmp/mish.sock \
MISH_WEB_DIR=/opt/mish/web \
bun run /opt/mish/server/index.js
```

Then open <http://127.0.0.1:9543>. Things to check when it does not work:

- **`MISH_WEB_DIR` is required for the UI.** Without it the server still starts and answers
  `/api/v1/*`, but there is no web client to load.
- **`MISH_ROOTS` must list what you want to scan.** It is a comma-separated allowlist; when it is
  empty, every scan from the UI is rejected.
- **CLI scans and the UI share snapshots only through the data directory.** Pass the same path
  as `mish scan --data-dir` and `MISH_DATA_DIR`.
- **The default bind is loopback and needs no token.** For `MISH_BIND=0.0.0.0:9543`, also set
  `MISH_ALLOWED_HOSTS` to the hostname you browse with; a token is generated into
  `$MISH_DATA_DIR/auth-token` unless `MISH_AUTH_TOKEN` is set. See [LAN access](#lan-access).
- **Permissions follow the user running the server.** A full-filesystem scan needs root or
  `CAP_DAC_READ_SEARCH`; otherwise unreadable directories are reported as scan errors.
- **Docker views are off by default.** `MISH_DOCKER=true` makes the core read `DOCKER_HOST` or
  `/var/run/docker.sock` directly, without the GET-only proxy the compose stack uses. Rootless
  Docker and Podman report the views as unavailable.

To keep it running, a systemd unit along these lines works. It grants the one capability a
full scan needs instead of running as root:

```ini
# /etc/systemd/system/mish.service
[Unit]
Description=mish disk-space analyzer
After=network.target

[Service]
User=mish
WorkingDirectory=/opt/mish
Environment=MISH_DATA_DIR=/var/lib/mish
Environment=MISH_ROOTS=/
Environment=MISH_CORE_BIN=/usr/local/bin/mish
Environment=MISH_CORE_SOCKET=/run/mish/mish.sock
Environment=MISH_WEB_DIR=/opt/mish/web
ExecStart=/usr/local/bin/bun run /opt/mish/server/index.js
AmbientCapabilities=CAP_DAC_READ_SEARCH
CapabilityBoundingSet=CAP_DAC_READ_SEARCH
NoNewPrivileges=true
StateDirectory=mish
RuntimeDirectory=mish
Restart=on-failure

[Install]
WantedBy=multi-user.target
```

If you only need to browse results, the binary has a terminal UI that needs none of this:
`mish tui --view treemap --data-dir ./data`.

### Build from source

To build every part yourself, for a release that has no archive or to run a modified checkout, you
need `git`, [Rust](https://rustup.rs) and [Bun](https://bun.sh). `rust-toolchain.toml` pins the Rust
version, so `rustup` installs the right toolchain on the first `cargo` call.

```bash
git clone https://github.com/Roobyx/mish.git && cd mish
git checkout v1.22.0               # a release tag, or stay on main for the latest

# Rust core: the mish binary
cargo build --release --locked --bin mish

# API server and web client
bun install --frozen-lockfile
bun run --filter '@mish/server' build
bun run --filter '@mish/web' build
```

| Part | Output |
| --- | --- |
| `mish` binary (scanner, CLI, `tui`, `daemon`) | `target/release/mish` |
| API server | `apps/server/dist/` (`index.js`) |
| Web client | `apps/web/dist/` |

The server reads its version from `apps/server/package.json`, so keep that file next to the
`dist/` folder if you copy the server elsewhere. Then run it as in [Bare metal](#bare-metal), with
your own paths:

```bash
MISH_DATA_DIR="$HOME/.local/share/mish" \
MISH_ROOTS=/ \
MISH_CORE_BIN="$PWD/target/release/mish" \
MISH_CORE_SOCKET=/tmp/mish.sock \
MISH_WEB_DIR="$PWD/apps/web/dist" \
bun run apps/server/dist/index.js
```

Notes:

- The release binaries are static musl builds made inside the Docker image. A plain
  `cargo build` links against your system's libc instead; it runs on your machine but is not the
  same artefact.
- The web client is built to serve at the origin root. To serve it under a sub-path such as
  `/app/` behind a reverse proxy, set `MISH_WEB_BASE=/app/` for the web build.
- The Docker image runs the Rust and TypeScript test suites while building. Run them yourself with
  `cargo test --workspace` and `bun run test` (see [Development](#development)).

### Requirements

- Linux is the primary target and has the fast path. The portable scanner builds on macOS and
  Windows; the Linux path is the tuned one.
- Docker Engine with Compose v2 for the stack.
- Root, or `CAP_DAC_READ_SEARCH`, for a full-filesystem scan. The compose stack grants exactly that
  one capability.

### LAN access

Publishing beyond loopback requires a token and an explicit Host allowlist:

```bash
MISH_PUBLISH_ADDR=0.0.0.0 \
MISH_BIND=0.0.0.0:9543 \
MISH_AUTH_TOKEN="$(openssl rand -hex 32)" \
MISH_ALLOWED_HOSTS=mish.lan \
docker compose up -d
```

Put TLS in front of it (Traefik, Caddy, Nginx) and set `MISH_TRUST_PROXY=true` only when a
trusted proxy sets the forwarding headers.

## Configuration

| Variable | Default | Purpose |
| --- | --- | --- |
| `MISH_DATA_DIR` | `./data` | Catalog, snapshots and journal |
| `MISH_BIND` | `127.0.0.1:9543` | Server bind address; non-loopback requires a token |
| `MISH_AUTH_TOKEN` | — | Bearer token for the API; auto-generated off-loopback |
| `MISH_ALLOWED_HOSTS` | `localhost,127.0.0.1,[::1]` | Accepted `Host` headers (DNS-rebinding guard) |
| `MISH_TRUST_PROXY` | `false` | Trust `X-Forwarded-*` from a reverse proxy |
| `MISH_ROOTS` | — | Canonical allowlist of scannable roots; empty rejects scans |
| `MISH_DOCKER` | `false` | Enable the Docker collector and routes |
| `MISH_CORE_SOCKET` | `/tmp/mish.sock` | Unix socket for the core daemon |
| `MISH_CORE_BIN` | — | `mish` binary the server supervises |
| `MISH_WEB_DIR` | — | Built web client to serve |
| `MISH_DOCKER_SOCKET` | `$DOCKER_HOST` or `/var/run/docker.sock` | Docker endpoint |
| `MISH_MAX_SSE` | `32` | Concurrent SSE progress streams |
| `MISH_MAX_BODY_BYTES` | `1048576` | Maximum JSON request body |
| `MISH_DOCS_URL` | GitHub errors page | Docs base or page URL used for the `docs` link in API errors |

Compose-specific variables (`MISH_PORT`, `MISH_SITE_PORT`, `HOST_MOUNT`,
`MISH_PUBLISH_ADDR`, `MISH_TAG`) are documented in
[`deploy/compose/.env.example`](deploy/compose/.env.example). Limits are enforced in both the
server and the core: 32 roots, 128 exclusions, 4 concurrent scans, depth 32, 10k query results and a
100k export cap.

## CLI

The `mish` binary works standalone — no daemon needed for a one-shot scan — and every command
accepts `--json`.

### Download the binary

Every [GitHub release](https://github.com/Roobyx/mish/releases/latest) ships static Linux binaries
(musl, no dependencies) for `amd64` and `arm64`, each with a `.sha256` checksum. They are the same
build the Docker image runs. The binary is the CLI, `tui` and daemon only; the web UI also needs the
API server and web client, see [Bare metal](#bare-metal). To install one on a server:

```bash
VERSION=1.21.3   # the release you want
ARCH=amd64       # or arm64
curl -fsSLO "https://github.com/Roobyx/mish/releases/download/v${VERSION}/mish-${VERSION}-linux-${ARCH}.tar.gz"
curl -fsSLO "https://github.com/Roobyx/mish/releases/download/v${VERSION}/mish-${VERSION}-linux-${ARCH}.tar.gz.sha256"
sha256sum -c "mish-${VERSION}-linux-${ARCH}.tar.gz.sha256"
tar -xzf "mish-${VERSION}-linux-${ARCH}.tar.gz"
sudo install "mish-${VERSION}-linux-${ARCH}/mish" /usr/local/bin/mish
mish --version
```

To build it yourself instead, see [Build from source](#build-from-source); the binary lands in
`target/release/mish`. A running container also has it at `/usr/local/bin/mish`
(`docker compose exec mish mish --help`).

### Usage

```bash
# Scan a path and write a snapshot
mish scan /var --data-dir ./data --json

# Browse the result
mish top /var -n 25 --metric alloc --json
mish find /var --size +1G --mtime -180d --json
mish diff <older-snapshot> <newer-snapshot> --json

# Terminal UI
mish tui --data-dir ./data
mish tui --view treemap --data-dir ./data
mish tui --view histogram --dim ext --data-dir ./data

# Daemon for the API server
mish daemon --socket /tmp/mish.sock --data-dir ./data
```

| Command | Purpose |
| --- | --- |
| `scan <path...>` | Scan and index (`--incremental`, `--one-file-system`, `--follow-symlinks`, `--exclude`, `--apparent`, `--threads`) |
| `daemon` | Unix-socket JSON-RPC server |
| `ls [path]` | List children (`--sort`, `--limit`) |
| `du [path]` | Subtree sizes (`--depth`, `--apparent`) |
| `top [path]` | Largest entries (`-n`, `--kind`, `--metric`) |
| `find [path]` | Filter by size, mtime, extension, owner or duplicate status |
| `tree [path]` | Print the hierarchy (`--depth`) |
| `tui [path]` | Browse in the terminal: `--view bars\|treemap\|histogram`, `--dim size\|ext\|age\|owner` |
| `ext [path]` | Extension breakdown |
| `diff <a> <b>` | Growth and shrink between snapshots |
| `docker` | Containers, sizes and mounts (`--stats`) |
| `export <snap>` | CSV or JSON export |
| `snapshots` | `list`, `delete <id>`, `gc --keep N` |
| `config` | `get`, `set <key> <value>` |
| `completions <shell>` | Shell completions |

Metrics are **allocated** (blocks consumed, the default) or **apparent** (logical size). Hardlinked
files count once in allocated totals.

## Architecture

```mermaid
flowchart LR
  CLI["mish CLI"] --> CORE["Rust core<br/>scanner + query engine"]
  WEB["Svelte web client"] -->|REST / SSE| SRV["Bun + Hono server"]
  SRV -->|JSON-RPC over UDS| CORE
  CORE --> SNAP[("Snapshot<br/>manifest + columns")]
  SNAP --> CORE
  CORE -.->|GET only| PROXY["docker-socket-proxy"]
```

| Component | Path | Language | Responsibility |
| --- | --- | --- | --- |
| Core library | `crates/mish-core/` | Rust | Scanner, index, query engine, Docker collector |
| CLI / daemon | `crates/mish-cli/` | Rust | `mish` binary and UDS JSON-RPC server |
| IPC contract | `crates/mish-ipc/` | Rust | Protocol types, single source of truth |
| API server | `apps/server/` | TypeScript (Bun + Hono) | REST/SSE, orchestration, scheduler, static serving |
| Web client | `apps/web/` | TypeScript (Svelte 5 + Vite) | Treemap and all visualizations |
| Docs site | `apps/site/` | Astro + Starlight | Landing page and documentation |
| Shared types | `packages/api-types/` | TypeScript | Wire types and client generated from the IPC contract |
| Agent skill | `skills/mish/` | Markdown + scripts | Skill definition and helpers |

A snapshot is a directory of four flat files, not a database:

```text
snapshots/<id>/
  manifest.json   # metadata, stats, extension table, errors
  nodes.bin       # fixed-size node records; id = pre-order index
  names.bin       # concatenated names
  subtree.bin     # u32 subtree size per node
```

Pre-order emission makes every subtree a contiguous id range, so `subtree_size` turns a folder
total into a single read. The layout is versioned (`FORMAT_VERSION`), so a format change is a
breaking change rather than a silent one.

## Docker integration

Docker support is optional and read-only. You only need the socket proxy if you want the Docker
views; everything else works without it. The app never mounts `docker.sock`; it talks to a proxy
that allows GET requests only.

```yaml
services:
  docker-socket-proxy:
    image: tecnativa/docker-socket-proxy:v0.5.0
    environment:
      CONTAINERS: 1
      IMAGES: 1
      VOLUMES: 1
      EVENTS: 0
      POST: 0
    volumes:
      - /var/run/docker.sock:/var/run/docker.sock:ro

  mish:
    environment:
      MISH_DOCKER: "true"
      DOCKER_HOST: tcp://docker-socket-proxy:2375
    depends_on:
      - docker-socket-proxy
```

The Docker views show container, image and volume sizes, map mounts back to snapshot nodes, and
report live CPU and memory. With `MISH_DOCKER=false` those routes return 404 and every other
view keeps working. Rootless Docker and Podman simply report the Docker views as unavailable.

## Security model

mish is designed to run on a trusted host and read broadly, often the whole filesystem through a
read-only bind mount. The network-facing API is the main boundary.

1. **Read-only toward scanned files.** Nothing is deleted, moved or modified. Snapshots are written
   only to the data directory.
2. **Docker is read-only.** GET-only proxy; the socket is never mounted into the app.
3. **Loopback by default.** A non-loopback bind requires a bearer token; if none is supplied, one is
   generated and persisted with mode `0600`.
4. **Paths are validated.** Roots are checked against the canonical `MISH_ROOTS` allowlist;
   snapshot IDs are single path components.
5. **No heavyweight index and no telemetry.** Flat columns, `mmap`, SQLite for the small catalog,
   and zero external calls at runtime.
6. **Exports are neutralized.** CSV output defuses spreadsheet formulas; filenames are treated as
   untrusted input.

The full threat model is in [`SECURITY.md`](SECURITY.md). To report a vulnerability, follow the
private disclosure process described there.

## Development

Prerequisites: Rust (pinned by `rust-toolchain.toml`), Bun, and Docker for integration tests.

```bash
# Rust workspace
cargo build --workspace
cargo test --workspace
cargo clippy --workspace --all-targets -- -D warnings
cargo fmt --all -- --check

# TypeScript workspaces
bun install
bun run build
bun run test
bun run check      # Biome + per-workspace typecheck
```

Run the pieces individually:

```bash
# Core daemon
cargo run -p mish-cli -- daemon --socket /tmp/mish.sock --data-dir ./data

# API server
MISH_ROOTS=/var/data MISH_CORE_SOCKET=/tmp/mish.sock \
  bun run --filter '@mish/server' dev

# Web client
bun run --filter '@mish/web' dev

# Docs site
bun run --filter '@mish/site' dev
```

The Dockerfiles gate the image build on the Rust and TypeScript test suites, so a broken workspace
does not produce a runtime image.

## Documentation

- In-repo docs source: [`apps/site/src/content/docs/`](apps/site/src/content/docs/) — installation,
  CLI, API, configuration, Docker, web UI, security and troubleshooting.
- Agent skill: [`skills/mish/SKILL.md`](skills/mish/SKILL.md).
- Security policy: [`SECURITY.md`](SECURITY.md).
- Contribution guidelines: [`CONTRIBUTING.md`](CONTRIBUTING.md).
- Changelog: [`CHANGELOG.md`](CHANGELOG.md).

The docs site is built and served by the compose stack at <http://localhost:3300>.

## Project status

mish was built out of personal necessity: I needed to answer "where did the disk space go?" on headless 
machines I could not sit in front of, and nothing existing fit the constraints. It will be
maintained to the best of my abilities and available time.

- **Free to use.** Anyone is free to run, modify and redistribute it under the license terms.
- **No warranty and no responsibility.** The software is provided as-is. I take no responsibility
  for how the project is used by other people, or for any consequences of that use, including data
  loss, downtime or decisions made from its output. Test it before pointing it at anything you care
  about.
- **Roadmap.** A roadmap will be published in the future.
- **Feature suggestions are welcome.** Open an issue with the problem and the use case; see
  [`CONTRIBUTING.md`](CONTRIBUTING.md).

## Contributing

The project is open to community contributions. **Bugs are prioritized before features**: a
correctness bug gets triaged and fixed before new feature work, and feature requests are read and
kept but are not commitments.

Read [`CONTRIBUTING.md`](CONTRIBUTING.md) for the bug report checklist, the development setup, the
checks to run before opening a pull request, and the coding standards. For anything larger than a
bug fix, open an issue first so the design can be agreed on before code is written. Please keep
changes read-only toward scanned files, keep the scanner streaming, and add tests for changed
behavior.

## License

GPL-3.0-or-later. See [`LICENSE`](LICENSE).
