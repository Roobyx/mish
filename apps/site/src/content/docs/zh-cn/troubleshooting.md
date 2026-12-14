---
title: 故障排查
description: 解决 Docker 视图为空、端口已被占用、扫描失败和快照丢失等问题。
---

每个 API 错误都有一个稳定的代码、一条可读的消息和一个指向解决方法的链接。完整列表见[错误](/zh-cn/errors/)；本页按症状介绍常见情况。

## Docker 视图为空

无法访问 Docker 套接字。检查 `docker-socket-proxy` 是否在运行，以及 `DOCKER_HOST`
是否指向它（`tcp://docker-socket-proxy:2375`）。对 rootless Docker 和 Podman 的支持是尽力而为的。

## 扫描漏掉了文件

核心对某些文件夹没有读取权限。请以 root 运行它，或授予 `CAP_DAC_READ_SEARCH`。无法读取的条目会被记录为错误，扫描继续进行；请检查快照的
`errors` 计数。

## 核心显示为“idle”

服务器尚未连接到守护进程。确认 `MISH_CORE_SOCKET` 与守护进程绑定的套接字一致，并且 `MISH_CORE_BIN` 指向
`mish` 二进制文件。

## 网站端口已被占用

把 `MISH_SITE_PORT` 设置为一个空闲的主机端口（标准端口是 3000）。

## 大小与 `du` 不一致

mish 默认报告 **分配大小**（`st_blocks * 512`），且硬链接只计算一次。请与 `du`（同样是分配大小，并能识别硬链接）比较，而不是与
`du --apparent-size` 比较。稀疏文件会同时报告两种指标。

## 重置索引

停止堆栈并删除数据卷，然后重新扫描。mish 从不触碰被扫描的文件。
