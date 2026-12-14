---
title: 概述
description: mish 索引哪些内容、快照如何存储，以及从哪里开始。
---

mish 只回答一个问题：磁盘空间都去哪儿了？它把文件系统扫描成一个不可变的快照，由无界面的守护进程提供交互式
Web 客户端，并通过以 JSON 为先的 CLI 暴露同一份索引。

## 从这里开始

- [快速入门](/zh-cn/getting-started/)：运行 compose 堆栈，扫描一个路径，打开地图。
- [安装](/zh-cn/installation/)：compose、Portainer，以及从源码构建。
- [Web UI 指南](/zh-cn/web-ui/)：每个视图、颜色模式和深入查看方式。

## 什么是快照

快照是一个由平面文件组成的文件夹，而不是数据库。查询只读取它，从不重新遍历文件系统。

它包含四个平面文件：

- `manifest.json`：元数据、统计信息、扩展名表和扫描错误。
- `nodes.bin`：定长节点记录，以先序索引作为 id。
- `names.bin`：拼接在一起的名称。
- `subtree.bin`：每个节点一个 u32 子树大小。

节点按先序输出，因此每个子树都是一段连续的 id 范围。`subtree_size` 在扫描过程中回溯时计算。正是这一列让文件夹总量只需一次读取。

## 其余文档

- [架构](/zh-cn/architecture/)：进程边界、索引格式和数据流。
- [CLI](/zh-cn/cli/)：每个命令、JSON 约定和终端视图。
- [API](/zh-cn/api/)：供 Web 客户端使用的 REST 和 SSE 端点。
- [Docker](/zh-cn/docker/)：收集哪些数据，以及如何保持套接字只读。
- [配置](/zh-cn/configuration/)：环境变量和默认值。
- [安全](/zh-cn/security/)：只读保证、权限和网络暴露。
- [故障排查](/zh-cn/troubleshooting/)：各种故障情形以及首先要检查什么。
