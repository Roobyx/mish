---
title: 快速入门
description: 几分钟内扫描一个文件系统并在浏览器中浏览。
---

mish 快速回答一个问题：**我的磁盘空间都去哪儿了？** 它扫描文件系统并建立索引，生成不可变的快照，然后提供交互式
Web 客户端和以 JSON 为先的 CLI。

## 1. 运行

```bash
docker compose up -d --build
```

- Web 客户端 + API：<http://localhost:9543>
- 首页 + 文档：<http://localhost:3300>

compose 文件默认只在回环地址上发布端口，挂载一个仅限 GET 的 `docker-socket-proxy`，并以非特权用户运行应用。容器绑定
`0.0.0.0:9543` 以便 Docker 转发端口，因此首次访问时会要求输入自动生成的 API 令牌：

```bash
docker compose exec mish cat /data/auth-token
```

设置 `MISH_AUTH_TOKEN` 可以自行指定令牌。如需局域网访问，还要设置
`MISH_ALLOWED_HOSTS`；参见[安全](/zh-cn/security/)。

## 2. 扫描

打开 Web 客户端并点击 **扫描**，或者使用 API。根路径必须位于 `MISH_ROOTS` 之内（默认为 `/host`）：

```bash
curl -s -X POST http://localhost:9543/api/v1/scans \
  -H 'content-type: application/json' \
  -d '{"roots":["/host/etc"]}'
```

如果设置了 `MISH_AUTH_TOKEN`，请加上 `-H "Authorization: Bearer $MISH_AUTH_TOKEN"`。

## 3. 浏览

- **矩形树图** —— 面积即大小；点击矩形深入查看。
- **旭日图 / 冰柱图 / 气泡图** —— 同一层级结构的其他读法。
- **条形图 / 直方图 / 扩展名 / 时间 / 所有者** —— 排名和汇总视图。
- **Docker** —— 每个容器的大小、挂载和实时统计。
- **重复文件 / 差异** —— 清理候选，以及两个快照之间的增长。

## 下一步

- [安装](/zh-cn/installation/) —— compose、Portainer、二进制文件。
- [Web UI 指南](/zh-cn/web-ui/) —— 每个视图和颜色模式。
- [CLI 参考](/zh-cn/cli/) —— 完整的命令列表。
