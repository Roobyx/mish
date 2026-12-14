---
title: 架构
description: Rust 核心、TypeScript 服务器和索引格式。
---

mish 以一个带版本号的进程边界划分。

| 组件                 | 语言                         | 职责                                                  |
| -------------------- | ---------------------------- | ----------------------------------------------------- |
| `mish-core`          | Rust                         | 扫描器、索引（快照 + 列）、查询引擎、Docker 收集器    |
| `mish-cli`           | Rust                         | `mish` 二进制文件和基于 UDS JSON-RPC 的 `daemon`      |
| `mish-ipc`           | Rust                         | 协议类型——唯一的事实来源                              |
| `apps/server`        | TypeScript (Bun + Hono)      | REST/SSE、编排、静态文件服务                          |
| `apps/web`           | TypeScript (Svelte 5 + Vite) | 矩形树图和所有可视化                                  |
| `packages/api-types` | TypeScript                   | 与 `mish-ipc` 对应的共享传输类型                      |

## 索引格式（v1）

快照是一个文件夹：

```
snapshots/<id>/
  manifest.json   # metadata, stats, extension table, errors
  nodes.bin       # fixed-size node records; id = index (pre-order)
  names.bin       # concatenated names
  subtree.bin     # u32 subtree size per node
```

节点按先序输出，因此每个子树都是一段连续的 id 范围。`subtree_size` 在扫描过程中回溯时计算。格式带有版本号；任何布局变更都会提升
`FORMAT_VERSION`。

## 数据流

```
scan → pre-order nodes → snapshot → query engine (mmap) → JSON-RPC → REST/SSE → browser
```

服务器通过 Unix 套接字管理核心守护进程，并通过 SSE 把进度转发给浏览器。
