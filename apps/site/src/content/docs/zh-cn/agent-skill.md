---
title: 智能体技能
description: 让 AI 智能体安全地使用 mish——以 JSON 为先且只读。
---

`skills/mish/` 是一个一等公民的 Skill，让智能体能够安全地调查磁盘用量。

## 何时使用

- 磁盘已满或接近满。
- “`/var` 下面是什么占用了空间？”
- Docker 磁盘审计（容器/镜像/卷的大小和挂载）。
- 作为清理候选的大文件、旧（陈旧）文件。

## 核心工作流程

```bash
mish scan /var --json
mish du /var --depth 3 --json
mish top /var -n 50 --json
mish find /var --size +1G --mtime -180d --json
mish docker --json
```

当输出要传给下一步时，始终加上 `--json`。每个命令和端点的说明见该技能的 `reference.md`，任务示例见 `examples.md`。

## 安全

- **只读。** mish 从不删除或移动文件，也不提供任何破坏性操作。
- 在没有人工明确确认的情况下，绝不要根据结果执行破坏性清理（`rm`、`docker prune`）。只报告候选项，由人来操作。
- 遵守已配置的排除规则和已索引的根路径。
