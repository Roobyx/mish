---
title: CLI 参考
description: mish 的命令列表，以 JSON 为先且只读。
---

每个命令都接受 `--json`，并向 stdout 输出一个 JSON 对象。全局参数：`--data-dir`、`--snapshot`。

| 命令                       | 用途                                                                                                                       |
| -------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| `mish scan <path...>`      | 扫描路径并建立索引（`--incremental`、`--one-file-system`、`--follow-symlinks`、`--exclude <glob>`、`--apparent`、`--threads N`） |
| `mish daemon`              | 运行基于 Unix 套接字的 JSON-RPC 守护进程（`--socket`、`--data-dir`）                                                        |
| `mish ls [path]`           | 列出子项（`--sort`、`--limit`）                                                                                             |
| `mish du [path]`           | 子树大小（`--depth`、`--apparent`）                                                                                         |
| `mish top [path]`          | 最大的条目（`-n`、`--kind`、`--metric alloc\|apparent\|items`）                                                             |
| `mish find [path]`         | 按 `--size`、`--mtime`、`--ext`、`--owner`、`--dupe` 筛选                                                                   |
| `mish tree [path]`         | 打印层级结构（`--depth`）                                                                                                   |
| `mish tui [path]`          | 以按大小绘制的条形浏览子项（`--limit`、`--metric`、`--sort`）                                                               |
| `mish ext [path]`          | 按扩展名细分                                                                                                                |
| `mish diff <a> <b>`        | 快照之间的增长/缩小                                                                                                         |
| `mish docker`              | 容器、大小、挂载（`--stats`）                                                                                               |
| `mish export <snap>`       | 导出（`--format csv\|json`）                                                                                                |
| `mish snapshots`           | `list`、`delete <id>`、`gc --keep N`                                                                                        |
| `mish config`              | `get`、`set <key> <value>`                                                                                                  |
| `mish completions <shell>` | Shell 补全                                                                                                                  |

## 指标

- **allocated**（`sizeAlloc`）—— 实际占用的块（`st_blocks * 512`）；默认值。
- **apparent**（`sizeApparent`）—— 文件的逻辑大小。

硬链接的文件在分配大小总量中只计算一次；稀疏文件会同时报告两种指标。

## 终端视图

`mish tui [path]` 是交互式终端视图：它把一个路径的子项渲染为按大小绘制的条形，并一次读取一行命令，因此可以在 SSH
上、管道中以及没有 termios 层的终端里使用。空行向下翻页；单独输入一个数字会打开对应的子项。

```text
<enter> | j   page down        k        page up
u | ..        go to the parent g        go to the snapshot root
o | <n>       open child n     s        cycle the sort order
m             cycle the metric + | -    wider / narrower bars
q             quit
```

`--json` 会把一页内容输出为 JSON 后退出，因此同一视图也可以用于脚本。

## 示例

```bash
mish scan / --json
mish top / -n 25 --metric alloc --json
mish find / --size +1G --mtime -180d --json
mish diff <older> <newer> --json
mish snapshots gc --keep 3 --json
```
