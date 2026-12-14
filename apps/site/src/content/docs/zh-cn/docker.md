---
title: Docker 集成
description: 只读获取容器、镜像和卷的大小、挂载和实时统计。
---

mish 以 **只读** 方式访问 Docker Engine API——只发送 `GET` 请求，从不进行任何修改。

该集成是可选的。只有 Docker 视图需要套接字代理；扫描和其他所有视图在没有它时都能正常工作。如要不使用它运行，请删除
`docker-socket-proxy` 服务，设置 `MISH_DOCKER=false`，并从 `mish` 中删除 `DOCKER_HOST` 和 `depends_on`。

## 收集哪些数据

| 来源                                  | 数据                                                        |
| ------------------------------------- | ----------------------------------------------------------- |
| `/containers/json?size=1`             | 容器列表、`SizeRw`、`SizeRootFs`、镜像、状态、标签          |
| `/containers/{id}/json`               | 挂载（类型、来源、目标、RW）                                |
| `/containers/{id}/stats?stream=false` | CPU %、内存已用/上限、网络 RX/TX、块 I/O                    |
| `/images/json`、`/volumes`            | 镜像和卷的大小                                              |

## 最小权限

不要把 `docker.sock` 挂载到应用中。随附的 compose 文件会运行仅限 GET 的
[`tecnativa/docker-socket-proxy`](https://github.com/Tecnativa/docker-socket-proxy)，并让核心指向它：

```yaml
environment:
  DOCKER_HOST: tcp://docker-socket-proxy:2375
```

代理设置了 `POST=0`（仅 GET/HEAD）和 `EVENTS=0`。以 `:ro` 挂载套接字并不能阻止写入：套接字 inode
是只读的，但已连接的客户端仍然可以发出 API 请求。真正起控制作用的是代理。

设置 `MISH_DOCKER=false` 可完全禁用 Docker 数据收集；核心不会联系该端点，Docker API 路由返回 404。

收集器接受 `unix://`、`tcp://` 和 `http://` 端点。

## 故障情形

没有套接字、权限被拒绝，或使用 rootless Docker/Podman → Docker 视图显示不可用，其他一切照常工作。Docker 从来都不是必需的。
