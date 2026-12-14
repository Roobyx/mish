---
title: 错误
description: 每个 mish 错误代码的含义以及解决方法。
---

每个 API 失败都返回相同的 JSON 信封：

```json
{
  "error": "forbidden_host",
  "message": "The Host header \"mish.lan\" is not in the allowed list. Add mish.lan to MISH_ALLOWED_HOSTS, or use * behind a proxy that rewrites Host.",
  "docs": "https://mish.example/errors/#forbidden_host"
}
```

- `error` 是稳定的机器代码。请根据它而不是消息来做分支判断。
- `message` 说明发生了什么，通常会指出有问题的值。
- `docs` 链接到下文中该代码对应的小节。

`docs` 链接来自 `MISH_DOCS_URL`。它默认指向 GitHub 上的本页；把它设置为你的文档站点（例如 `https://mish.example`），链接就会打开渲染后的页面。也可以直接填写页面 URL。

## 访问和身份验证

### unauthorized

**401。** 没有 Bearer 令牌，或者令牌与服务器的令牌（`MISH_AUTH_TOKEN` 或自动生成的 `<dataDir>/auth-token`）不匹配。

除 `/api/v1/health` 外，每个端点都要发送 `Authorization: Bearer <token>`。如果你没有设置
`MISH_AUTH_TOKEN`，mish 会在 `<dataDir>/auth-token` 生成一个；用
`docker compose exec mish cat /data/auth-token` 读取。

### forbidden_host

**403。** 请求的 `Host` 标头不在允许列表中。这是防御 DNS 重绑定的机制，它针对的是你打开 mish 所用的 URL，而不是你扫描的路径。

允许列表始终包含 `localhost`、`127.0.0.1` 和 `[::1]`，加上 `MISH_ALLOWED_HOSTS` 中的每一项，以及当 `MISH_BIND`
是具体 IP 时的绑定地址。像 `0.0.0.0:9543` 这样的通配绑定不会添加任何内容，因此在你列出局域网客户端所用的名称或 IP 之前，它们都会被拒绝。

把浏览器使用的主机名或 IP 添加到 `MISH_ALLOWED_HOSTS`，不要带协议或端口：

```bash
MISH_ALLOWED_HOSTS=192.168.1.50,mish.lan
```

当反向代理或应用商店的路由器会改写 `Host` 时，请使用 `MISH_ALLOWED_HOSTS=*`；Bearer 令牌和 Origin 检查仍然有效。错误消息会指出被拒绝的主机。

### cross_site_request

**403。** 请求携带的 `Sec-Fetch-Site` 不是 `same-origin`/`none`。不安全的请求只接受来自同源 mish UI 的请求。请直接打开 UI，而不是从其他站点的
JavaScript 调用 API。

### invalid_origin

**403。** `Origin` 标头不是可解析的 URL。这通常是代理改写或删除了标头。请检查代理配置，或者仅在该代理可信、可以设置转发标头时才设置
`MISH_TRUST_PROXY=true`。

### cross_origin_request

**403。** `Origin` 中的主机与请求的 `Host` 不匹配。请在提供 API 的同一主机名下打开 UI。如果代理会改写 `Host`，请把公开主机名添加到
`MISH_ALLOWED_HOSTS`，并设置 `MISH_TRUST_PROXY=true`。

### unsupported_media_type

**415。** `POST`/`PUT`/`PATCH`/`DELETE` 请求没有使用 `Content-Type: application/json`。即使正文为空，也要发送 JSON 内容类型。

### rate_limited

**429。** 来自同一令牌、同一转发客户端或本地桶的请求每分钟超过 600 次。请稍候再试。在代理之后，请设置
`MISH_TRUST_PROXY=true`，让每个客户端使用独立的桶而不是共用一个。计数器保存在内存中，重启后会重置。

### payload_too_large

**413。** 请求正文超过了 `MISH_MAX_BODY_BYTES`（默认 1 MiB）。只有在确实需要发送更大的正文时才提高该限制；启动扫描只需传入路径，而不是文件内容。

## 请求校验

### not_found

**404。** 没有与该路径匹配的路由，或者扫描/快照 id 不存在。用 `GET /api/v1/scans` 列出扫描，并使用当前有效的 id。

### docker_disabled

**404。** Docker 集成已关闭。设置 `MISH_DOCKER=true`，并确保容器能够通过 `DOCKER_HOST` 访问仅限 GET 的套接字代理。

### invalid_json

**400。** 请求正文不是有效的 JSON。请检查是否有末尾多余的逗号、未加引号的键，或者正文是否以表单数据的形式发送。

### invalid_roots

**400。** `roots` 必须是包含 1 到 32 个非空字符串的数组，每个字符串最多 4096 个字符。请发送要扫描的容器路径，例如
`{ "roots": ["/host"] }`。

### invalid_cron

**400。** `cron` 必须是 5 字段的表达式：分钟 小时 日 月 星期。例如 `0 3 * * *` 表示每天 03:00 运行。

### invalid_enabled

**400。** `enabled` 必须是布尔值，而不是字符串 `"true"`。

### invalid_export_format

**400。** 导出的 `format` 查询参数必须是 `csv` 或 `json`。

### invalid_keep

**400。** `keep` 必须是数字。它表示垃圾回收时要保留的最新快照数量。

### invalid_docker_overlay_request

**400。** `/api/v1/docker/overlay-contents` 需要同时提供 `scan` 和 `container` 查询参数。

## 核心和扫描

### invalid_params

**400。** 核心拒绝了请求参数。消息会指出具体问题：
- `scan roots are not configured; set MISH_ROOTS` —— 没有挂载可用的根路径；参见
  [配置](/zh-cn/configuration/)。
- `root '…' is outside the configured MISH_ROOTS` —— 该路径不在允许的根路径之下。
- `invalid root '…'` —— 该路径不存在，或无法在容器内解析。
- `too many concurrent scans` —— 等待正在运行的扫描完成（上限为 4 个）。
- `too many exclusions` 或 `exclusion is longer than …` —— 减少或缩短匹配模式。
- `docker integration is disabled` —— 设置 `MISH_DOCKER=true`。

### conflict

**409。** 核心正忙，或者该操作与正在进行的扫描冲突。请在扫描完成后重试。

### unsupported_format

**422。** 该快照使用了当前构建不支持的索引格式写入，通常发生在降级之后。请重新扫描该路径或删除旧快照。

### method_not_found

**502。** 核心没有实现服务器调用的某个方法，这意味着服务器和核心的二进制文件版本不同。请部署相互匹配的版本；容器镜像中同时包含两者。

### parse_error

**502。** 核心返回了服务器无法解析的响应。请检查核心日志中是否有崩溃或交错的输出；服务器/核心版本不匹配也可能导致此问题。

### invalid_request

**502。** 服务器向核心发送了格式错误的 JSON-RPC 请求。这是一个缺陷或版本不匹配；请从 `GET /api/v1/version` 获取服务器和核心的版本，并收集日志。

### core_unavailable

**502。** 服务器无法通过 Unix 套接字连接到核心守护进程。请检查 `MISH_CORE_BIN` 是否指向 `mish` 二进制文件、`MISH_CORE_SOCKET`
是否与守护进程绑定的套接字一致，以及数据目录是否可写。崩溃的守护进程会自动重启；请在容器日志中查找
`core exited; restarting`。

### too_many_streams

**503。** 打开的进度流超过了 `MISH_MAX_SSE`（默认 32）个。请关闭另一个扫描标签页，或提高 `MISH_MAX_SSE`。

### scheduler_unavailable

**503。** 服务器启动时没有启动计划程序。请重启服务器；如果问题仍然存在，请报告从 `GET /api/v1/version` 获取的服务器和核心版本。

### internal_error

**500。** 服务器发生了意外错误。响应有意省略了细节；请阅读服务器日志中以 `"level":"error"` 开头的那一行，并连同
`GET /api/v1/version` 中的版本一起报告。

## CLI 失败

### cli

`mish` 会在 stderr 上打印 `error: <message>` 和一个 `docs:` 链接；使用 `--json` 时则输出 `{ "ok": false, "error": …,
"docs": … }`。消息会指出失败的步骤；常见原因有：
- **找不到快照** —— 该 id 不存在，或者还没有已完成的快照。运行
  `mish snapshots list`，或传入 `--snapshot <id>`。
- **数据目录不可读或不可写** —— 检查 `MISH_DATA_DIR`（默认 `./data`）及其权限。
- **无效的根路径或排除规则** —— 路径必须存在且位于 `MISH_ROOTS` 之下；通配符必须能被解析。
- **核心未运行** —— 对于需要调用守护进程的命令，`mish daemon` 必须在 `MISH_CORE_SOCKET` 上监听。

链接的基础地址来自 `MISH_DOCS_URL`，与服务器使用的是同一个变量。

## 启动和配置

这些信息会打印到容器日志或进程的 stderr 中，而不是作为 API 错误返回。

### `could not persist API token to …`

数据目录不可写。请在 `MISH_DATA_DIR` 挂载一个可写的卷（compose 文件使用 `/data`），或者自行设置 `MISH_AUTH_TOKEN`。

### `core spawn failed: …` or `core exited; restarting`

服务器无法启动核心二进制文件。请确认 `MISH_CORE_BIN` 存在且可执行、套接字所在的文件夹存在，并且进程有足够的内存。服务器会退避后重试，但在守护进程运行之前，API
会一直返回 `core_unavailable`。

### `no usable MISH_ROOTS; all scan requests will be rejected`

配置的根路径在容器内都不存在。请把 `MISH_ROOTS` 设置为已挂载的路径（例如 `/host`），并确保主机文件系统以只读方式挂载在该路径上。

### `MISH_DATA_DIR is empty`

没有数据目录时，核心拒绝启动。请设置 `MISH_DATA_DIR`（compose 设置为 `/data`）。

### Address already in use

另一个进程占用了该端口。请修改 `MISH_PORT`（主机侧）或 `MISH_BIND`（容器侧），或者停止另一个进程。

## 另请参阅

- [配置](/zh-cn/configuration/)：所有 `MISH_*` 变量。
- [安全](/zh-cn/security/)：令牌、Host 和代理模型。
- [故障排查](/zh-cn/troubleshooting/)：按症状排查的解决方法。
