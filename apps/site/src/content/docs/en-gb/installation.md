---
title: Installation
description: Docker compose, Portainer, and running from source.
---

## Docker compose (recommended)

```bash
git clone https://github.com/Roobyx/mish
cd mish
docker compose up -d --build
```

| Service               | Port   | Purpose                                                             |
| --------------------- | ------ | ------------------------------------------------------------------- |
| `mish`            | `9543` | API + web client (bundles the Rust core)                            |
| `mish-site`       | `3300` | Landing + docs (canonical 3000; override with `MISH_SITE_PORT`) |
| `docker-socket-proxy` | —      | GET-only Docker API access (optional, Docker views only)            |

The host filesystems are bind-mounted read-only, the app runs as an unprivileged user with only
`CAP_DAC_READ_SEARCH`, and it never mounts `docker.sock` directly. The app port is published on
loopback by default. The container binds `0.0.0.0:9543` so Docker can forward the port; if no
`MISH_AUTH_TOKEN` is set, a token is generated in `/data/auth-token`. Read it with
`docker compose exec mish cat /data/auth-token`.

`docker-socket-proxy` and `mish-site` are optional. The proxy only feeds the Docker views; to drop
it, remove the service, set `MISH_DOCKER=false`, and remove `DOCKER_HOST` and `depends_on` from
`mish`. On rootless Podman or Docker there is no `/var/run/docker.sock`, so the Docker views are
unavailable either way. `mish-site` only serves these docs.

For LAN access, set `MISH_PUBLISH_ADDR=0.0.0.0`, `MISH_BIND=0.0.0.0:9543`, a strong
`MISH_AUTH_TOKEN` and `MISH_ALLOWED_HOSTS`; see [Security](/en-gb/security/).

## Portainer

Use `deploy/compose/portainer-stack.yml`: **Stacks → Add stack → paste/upload → set environment
variables → Deploy**. See `deploy/compose/.env.example` for `MISH_PORT`,
`MISH_SITE_PORT`, `HOST_MOUNT`, `MISH_ROOTS`, `MISH_AUTH_TOKEN`,
`MISH_ALLOWED_HOSTS` and `DOCKER_HOST`.

## CLI binary

Every [GitHub release](https://github.com/Roobyx/mish/releases/latest) attaches static Linux
binaries (musl) for `amd64` and `arm64` with `.sha256` checksums: the same build the Docker image
runs. Download `mish-<version>-linux-<arch>.tar.gz`, check it with `sha256sum -c`, extract it and
put `mish` on your `PATH`. It runs scans, the TUI and the daemon on its own; see [CLI](/en-gb/cli/).

The binary does not serve the web UI. For that, see [Without containers](#without-containers).

## Without containers

The web UI on port 9543 is the Bun API server plus the built web client; the server supervises the
`mish` daemon. Releases after 1.21.3 attach both as `mish-web-<version>.tar.gz` (`server/`, `web/`
and `package.json`; one archive for every architecture). Extract it, install
[Bun](https://bun.sh), and start the server:

```bash
mkdir -p /opt/mish && tar -xzf mish-web-<version>.tar.gz -C /opt/mish --strip-components=1
MISH_DATA_DIR=/var/lib/mish \
MISH_ROOTS=/ \
MISH_CORE_BIN=/usr/local/bin/mish \
MISH_CORE_SOCKET=/tmp/mish.sock \
MISH_WEB_DIR=/opt/mish/web \
bun run /opt/mish/server/index.js
```

Without `MISH_WEB_DIR` the server answers the API but serves no UI. The README has a systemd unit
and a troubleshooting list.

## From source

```bash
# Rust core + CLI
cargo build --workspace --release

# TypeScript (Bun workspaces)
bun install
bun run --filter '*' build
```

Run the core daemon and the server:

```bash
mish daemon --socket /tmp/mish.sock --data-dir ./data
MISH_ROOTS=/var/data \
MISH_DATA_DIR="$PWD/data" \
MISH_AUTH_TOKEN="$(openssl rand -hex 32)" \
MISH_CORE_SOCKET=/tmp/mish.sock \
MISH_WEB_DIR="$PWD/apps/web/dist" \
bun run --filter '@mish/server' start
```

`MISH_ROOTS` is required: without it the daemon rejects every scan. If the server binds a
non-loopback address it also requires `MISH_AUTH_TOKEN`. `MISH_WEB_DIR` is what serves the web UI;
without it only the API is available.

## Permissions

The core needs broad **read** access to the scanned filesystem. Prefer running it as an
unprivileged user with `CAP_DAC_READ_SEARCH` rather than root. Docker integration additionally
needs access to the Docker API; use the GET-only socket proxy.
