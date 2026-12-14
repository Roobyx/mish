---
title: 配置
description: 每个环境变量、端口、挂载和扫描选项，及其默认值和用途。
---

## 环境变量

| 变量                  | 默认值                                   | 用途                                                                 |
| --------------------- | ---------------------------------------- | -------------------------------------------------------------------- |
| `MISH_DATA_DIR`       | `./data`                                 | 目录库、快照和日志                                                   |
| `MISH_BIND`           | `127.0.0.1:9543`                         | 服务器绑定地址；非回环地址需要令牌                                   |
| `MISH_AUTH_TOKEN`     | —                                        | API 要求的 Bearer 令牌（绑定非回环地址时必需）                       |
| `MISH_ALLOWED_HOSTS`  | `localhost,127.0.0.1,[::1]`              | 接受的 `Host` 标头（防御 DNS 重绑定）                                |
| `MISH_TRUST_PROXY`    | `false`                                  | 信任来自反向代理的 `X-Forwarded-Host`/`X-Forwarded-For`              |
| `MISH_MAX_SSE`        | `32`                                     | 并发 SSE 进度流的最大数量                                            |
| `MISH_MAX_BODY_BYTES` | `1048576`                                | JSON 请求正文的最大大小                                              |
| `MISH_DOCS_URL`       | GitHub 错误页面                          | 错误中 `docs` 链接使用的文档基础 URL 或页面 URL（`/errors/#<code>`） |
| `MISH_CORE_SOCKET`    | `/tmp/mish.sock`                         | 核心守护进程的 Unix 套接字                                           |
| `MISH_CORE_BIN`       | —                                        | 服务器所管理的 `mish` 二进制文件路径                                 |
| `MISH_ROOTS`          | —                                        | 可扫描根路径的规范允许列表（逗号分隔）；为空则拒绝扫描               |
| `MISH_DOCKER`         | `false`                                  | 启用 Docker 集成（同时控制核心收集器）                               |
| `MISH_WEB_DIR`        | —                                        | 要提供的已构建 SPA 资源所在的文件夹                                  |
| `MISH_DOCKER_SOCKET`  | `$DOCKER_HOST` 或 `/var/run/docker.sock` | Docker 端点（`unix://`、`tcp://`）                                   |
| `DOCKER_HOST`         | —                                        | 未设置 `MISH_DOCKER_SOCKET` 时使用的 Docker 端点                     |

Compose 还会读取 `MISH_PUBLISH_ADDR`（默认 `127.0.0.1`）、`MISH_PORT` 和
`MISH_SITE_PORT`。

## 身份验证

设置 `MISH_AUTH_TOKEN`，并在除 `/api/v1/health` 外的每个 API 请求中发送 `Authorization: Bearer <token>`。Web
客户端在每个标签页中只请求一次令牌，并将其保存在 `sessionStorage` 中；令牌绝不会放进 URL。如果非回环绑定没有令牌，服务器会生成一个，并写入
`<dataDir>/auth-token`（权限 `0600`）。也可以改由反向代理提供自己的身份验证。

## 扫描选项

`incremental`、`oneFileSystem`（默认 true）、`followSymlinks`、`exclusions`（gitignore 通配符）、
`ignoreFiles`、`threads`、`allocated`（默认 true）。

服务器和核心会强制执行以下限制：最多 32 个根路径、128 条排除规则、4 个并发扫描、10k 条查询结果、深度 32，以及 100k 的导出上限。

## 快照和垃圾回收

每次扫描都会生成一个不可变的快照。`snapshots gc --keep N`（或 `POST /api/v1/gc`）会删除最新 N 个之外的已完成快照。数据备份 = 复制
`blocks/`（如果存在）、`snapshots/` 和 `catalog.db`。
