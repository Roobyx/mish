---
title: CLI リファレンス
description: mish のコマンド体系。JSON ファーストで読み取り専用です。
---

すべてのコマンドは `--json` を受け付け、JSON オブジェクトを1つ stdout に書き出します。グローバルフラグは `--data-dir` と `--snapshot` です。

| コマンド                   | 用途                                                                                                                                         |
| -------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `mish scan <path...>`      | パスをスキャンしてインデックス化（`--incremental`、`--one-file-system`、`--follow-symlinks`、`--exclude <glob>`、`--apparent`、`--threads N`） |
| `mish daemon`              | Unix ソケットの JSON-RPC デーモンを実行（`--socket`、`--data-dir`）                                                                          |
| `mish ls [path]`           | 子を一覧表示（`--sort`、`--limit`）                                                                                                          |
| `mish du [path]`           | サブツリーのサイズ（`--depth`、`--apparent`）                                                                                                |
| `mish top [path]`          | 最大のエントリ（`-n`、`--kind`、`--metric alloc\|apparent\|items`）                                                                          |
| `mish find [path]`         | `--size`、`--mtime`、`--ext`、`--owner`、`--dupe` で絞り込み                                                                                 |
| `mish tree [path]`         | 階層を出力（`--depth`）                                                                                                                      |
| `mish tui [path]`          | 子をサイズ付きの棒で閲覧（`--limit`、`--metric`、`--sort`）                                                                                  |
| `mish ext [path]`          | 拡張子別の内訳                                                                                                                               |
| `mish diff <a> <b>`        | スナップショット間の増減                                                                                                                     |
| `mish docker`              | コンテナー、サイズ、マウント（`--stats`）                                                                                                    |
| `mish export <snap>`       | エクスポート（`--format csv\|json`）                                                                                                         |
| `mish snapshots`           | `list`、`delete <id>`、`gc --keep N`                                                                                                         |
| `mish config`              | `get`、`set <key> <value>`                                                                                                                   |
| `mish completions <shell>` | シェル補完                                                                                                                                   |

## 指標

- **allocated**（`sizeAlloc`）— 実際に消費しているブロック（`st_blocks * 512`）。デフォルトです。
- **apparent**（`sizeApparent`）— 論理的なファイルサイズ。

ハードリンクされたファイルは割り当てサイズの合計で1回だけ数えます。スパースファイルは両方の指標を報告します。

## ターミナルビュー

`mish tui [path]` はインタラクティブなターミナルビューです。パスの子をサイズ付きの棒で表示し、1行ずつコマンドを読み取るため、SSH 経由でも、パイプの中でも、termios 層のないターミナルでも動きます。空行で次のページへ進み、数字だけを入力するとその子を開きます。

```text
<enter> | j   page down        k        page up
u | ..        go to the parent g        go to the snapshot root
o | <n>       open child n     s        cycle the sort order
m             cycle the metric + | -    wider / narrower bars
q             quit
```

`--json` は1ページ分を JSON で出力して終了するので、同じビューをスクリプトからも使えます。

## 例

```bash
mish scan / --json
mish top / -n 25 --metric alloc --json
mish find / --size +1G --mtime -180d --json
mish diff <older> <newer> --json
mish snapshots gc --keep 3 --json
```
