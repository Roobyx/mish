---
title: アーキテクチャ
description: Rust のコア、TypeScript のサーバー、インデックス形式。
---

mish は、バージョン管理されたプロセス境界で分割されています。

| コンポーネント       | 言語                         | 役割                                                                         |
| -------------------- | ---------------------------- | ---------------------------------------------------------------------------- |
| `mish-core`          | Rust                         | スキャナー、インデックス（スナップショット + 列）、クエリエンジン、Docker コレクター |
| `mish-cli`           | Rust                         | `mish` バイナリと UDS JSON-RPC の `daemon`                                   |
| `mish-ipc`           | Rust                         | プロトコルの型。唯一の信頼できる情報源                                       |
| `apps/server`        | TypeScript (Bun + Hono)      | REST/SSE、オーケストレーション、静的ファイルの配信                           |
| `apps/web`           | TypeScript (Svelte 5 + Vite) | ツリーマップとすべての可視化                                                 |
| `packages/api-types` | TypeScript                   | `mish-ipc` と対応する共有のワイヤー型                                        |

## インデックス形式（v1）

スナップショットは1つのフォルダーです。

```
snapshots/<id>/
  manifest.json   # metadata, stats, extension table, errors
  nodes.bin       # fixed-size node records; id = index (pre-order)
  names.bin       # concatenated names
  subtree.bin     # u32 subtree size per node
```

ノードは前順で出力されるため、どのサブツリーも連続した ID の範囲になります。`subtree_size` はスキャン中、ツリーを戻る途中で計算されます。形式はバージョン管理されており、レイアウトを変更すると必ず `FORMAT_VERSION` が上がります。

## データの流れ

```
scan → pre-order nodes → snapshot → query engine (mmap) → JSON-RPC → REST/SSE → browser
```

サーバーは Unix ソケット経由でコアデーモンを監視し、進捗を SSE でブラウザーへ中継します。
