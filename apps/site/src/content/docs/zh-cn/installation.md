---
title: 安装
description: Docker compose、Portainer，以及从源码运行。
---

## Docker compose（推荐）

```bash
git clone https://github.com/Roobyx/mish
cd mish
docker compose up -d --build
```

| 服务                  | 端口   | 用途                                                       |
| --------------------- | ------ | ---------------------------------------------------------- |
| `mish`                | `9543` | API + Web 客户端（内置 Rust 核心）                         |
| `mish-site`           | `3300` | 首页 + 文档（标准端口 3000；可用 `MISH_SITE_PORT` 覆盖）   |
| `docker-socket-proxy` | —      | 仅限 GET 的 Docker API 访问（可选，仅用于 Docker 视图）    |

主机文件系统以只读方式绑定挂载，应用以仅拥有 `CAP_DAC_READ_SEARCH` 的非特权用户运行，并且从不直接挂载
`docker.sock`。应用端口默认只在回环地址上发布。容器绑定 `0.0.0.0:9543` 以便 Docker 转发端口；如果没有设置
`MISH_AUTH_TOKEN`，会在 `/data/auth-token` 中生成一个令牌。可以用
`docker compose exec mish cat /data/auth-token` 读取。

`docker-socket-proxy` 和 `mish-site` 是可选的。代理只为 Docker 视图提供数据；如要去掉它，请删除该服务，设置
`MISH_DOCKER=false`，并从 `mish` 中删除 `DOCKER_HOST` 和 `depends_on`。在 rootless Podman 或 Docker 上没有
`/var/run/docker.sock`，因此 Docker 视图无论如何都不可用。`mish-site` 只用于提供这些文档。

如需局域网访问，请设置 `MISH_PUBLISH_ADDR=0.0.0.0`、`MISH_BIND=0.0.0.0:9543`、一个强
`MISH_AUTH_TOKEN` 以及 `MISH_ALLOWED_HOSTS`；参见[安全](/zh-cn/security/)。

## Portainer

使用 `deploy/compose/portainer-stack.yml`：**Stacks → Add stack → 粘贴/上传 → 设置环境变量 → Deploy**。
`MISH_PORT`、`MISH_SITE_PORT`、`HOST_MOUNT`、`MISH_ROOTS`、`MISH_AUTH_TOKEN`、
`MISH_ALLOWED_HOSTS` 和 `DOCKER_HOST` 的说明见 `deploy/compose/.env.example`。

## CLI 二进制文件

每个 [GitHub release](https://github.com/Roobyx/mish/releases/latest) 都附带适用于 `amd64` 和 `arm64`
的静态 Linux 二进制文件（musl）以及 `.sha256` 校验和，与 Docker 镜像运行的是同一个构建。下载
`mish-<version>-linux-<arch>.tar.gz`，用 `sha256sum -c` 校验，解压后把 `mish` 放到 `PATH` 中。它可以独立运行扫描、TUI
和守护进程；参见 [CLI](/zh-cn/cli/)。

二进制文件不提供 Web UI。如需 Web UI，请参见[不使用容器](#不使用容器)。

## 不使用容器

9543 端口上的 Web UI 由 Bun API 服务器加上构建好的 Web 客户端组成；服务器负责管理 `mish` 守护进程。1.21.3
之后的版本会把两者打包为 `mish-web-<version>.tar.gz`（包含 `server/`、`web/` 和 `package.json`；所有架构共用一个归档）。解压后安装
[Bun](https://bun.sh)，然后启动服务器：

```bash
mkdir -p /opt/mish && tar -xzf mish-web-<version>.tar.gz -C /opt/mish --strip-components=1
MISH_DATA_DIR=/var/lib/mish \
MISH_ROOTS=/ \
MISH_CORE_BIN=/usr/local/bin/mish \
MISH_CORE_SOCKET=/tmp/mish.sock \
MISH_WEB_DIR=/opt/mish/web \
bun run /opt/mish/server/index.js
```

没有 `MISH_WEB_DIR` 时，服务器会响应 API 但不提供 UI。README 中有一个 systemd 单元文件和一份故障排查清单。

## 从源码构建

```bash
# Rust core + CLI
cargo build --workspace --release

# TypeScript (Bun workspaces)
bun install
bun run --filter '*' build
```

运行核心守护进程和服务器：

```bash
mish daemon --socket /tmp/mish.sock --data-dir ./data
MISH_ROOTS=/var/data \
MISH_DATA_DIR="$PWD/data" \
MISH_AUTH_TOKEN="$(openssl rand -hex 32)" \
MISH_CORE_SOCKET=/tmp/mish.sock \
MISH_WEB_DIR="$PWD/apps/web/dist" \
bun run --filter '@mish/server' start
```

`MISH_ROOTS` 是必需的：没有它，守护进程会拒绝所有扫描。如果服务器绑定的是非回环地址，还必须设置
`MISH_AUTH_TOKEN`。`MISH_WEB_DIR` 用于提供 Web UI；没有它时只有 API 可用。

## 权限

核心需要对被扫描的文件系统拥有广泛的 **读取** 权限。建议以拥有 `CAP_DAC_READ_SEARCH` 的非特权用户运行，而不是 root。Docker
集成还需要访问 Docker API；请使用仅限 GET 的套接字代理。
