---
title: 安全与隐私
description: 只读扫描、令牌认证、最小权限的 Docker 访问和路径校验。
---

## 只读扫描

mish 从不删除、移动或修改被扫描的文件。唯一的写入发生在它自己的数据目录中（快照和目录库）。

快照管理对 **应用数据** 具有破坏性，但不会影响被扫描的文件：`DELETE
/api/v1/scans/:id`、`POST /api/v1/gc` 和 `mish snapshots delete|gc` 会删除快照。请相应地保护好 API。

## 身份验证和网络暴露

服务器默认绑定 `127.0.0.1:9543`。回环绑定可以不启用身份验证；任何其他绑定都需要令牌。如果未设置
`MISH_AUTH_TOKEN`，服务器会生成一个，并保存到 `<dataDir>/auth-token`（权限 `0600`）。如需稳定的访问，请自行设置令牌。

compose 文件默认只在回环地址上发布，但容器监听 `0.0.0.0:9543`，以便 Docker 转发端口。由于这是非回环绑定，首次访问时会要求输入自动生成的令牌；用以下命令读取：

```bash
docker compose exec mish cat /data/auth-token
```

如需局域网访问：

1. 设置 `MISH_PUBLISH_ADDR=0.0.0.0` 和 `MISH_BIND=0.0.0.0:9543`。
2. 设置一个强 `MISH_AUTH_TOKEN`（`openssl rand -hex 32`）。API 要求
   `Authorization: Bearer <token>`。
3. 把 `MISH_ALLOWED_HOSTS` 设置为客户端使用的主机名/IP。
4. 在反向代理上终止 TLS。只有当该代理可信、可以设置 `X-Forwarded-Host`/`X-Forwarded-For` 时，才设置
   `MISH_TRUST_PROXY=true`。

API 还会拒绝跨源的不安全请求和非 JSON 的 POST/PUT/PATCH 正文，并使用 Host 允许列表来降低 DNS 重绑定风险。健康检查端点保持无需认证，以便容器健康检查使用。

## 路径校验

`MISH_ROOTS` 是一个允许列表。核心会将每个请求的扫描根路径规范化（解析符号链接），并拒绝任何不等于或不位于允许根路径之下的路径。未配置根路径时，所有扫描都会被拒绝。请让该列表尽可能窄。

## 权限

核心需要对被扫描的文件系统拥有广泛的 **读取** 权限。容器以仅拥有 `CAP_DAC_READ_SEARCH` 的非特权 `mish`
用户运行；主机文件系统以只读方式挂载。不要添加写入能力，也不要以读写方式挂载主机路径。

## Docker

发往 Docker Engine API 的只有 `GET` 请求。compose 文件让应用通过仅限 GET 的套接字代理（`POST=0`）访问；代理是唯一接触
`docker.sock` 的服务。设置 `MISH_DOCKER=false` 可完全禁用 Docker 集成。

以只读方式挂载 `docker.sock` **并不能** 阻止对 API 的写入：`:ro` 只保护套接字 inode。真正起控制作用的是代理。

## 无遥测

运行时没有任何外部网络调用。mish 完全可以离线运行。

## 报告漏洞

请私下向维护者报告安全问题，而不要公开提交 issue。请附上版本、部署方式和最小复现步骤。当前的披露政策见仓库中的
`SECURITY.md`。
