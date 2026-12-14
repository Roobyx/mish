---
title: Arsitektur
description: Core Rust, server TypeScript, dan format indeks.
---

mish dipisah pada batas proses yang berversi.

| Komponen             | Bahasa                       | Tanggung jawab                                                              |
| -------------------- | ---------------------------- | --------------------------------------------------------------------------- |
| `mish-core`          | Rust                         | Pemindai, indeks (snapshot + kolom), mesin kueri, kolektor Docker           |
| `mish-cli`           | Rust                         | Biner `mish` dan `daemon` JSON-RPC melalui UDS                              |
| `mish-ipc`           | Rust                         | Tipe protokol — satu-satunya sumber kebenaran                               |
| `apps/server`        | TypeScript (Bun + Hono)      | REST/SSE, orkestrasi, penyajian file statis                                 |
| `apps/web`           | TypeScript (Svelte 5 + Vite) | Treemap dan semua visualisasi                                               |
| `packages/api-types` | TypeScript                   | Tipe wire bersama yang mencerminkan `mish-ipc`                              |

## Format indeks (v1)

Snapshot adalah sebuah direktori:

```
snapshots/<id>/
  manifest.json   # metadata, stats, extension table, errors
  nodes.bin       # fixed-size node records; id = index (pre-order)
  names.bin       # concatenated names
  subtree.bin     # u32 subtree size per node
```

Node dikeluarkan secara pre-order, sehingga setiap subtree adalah rentang id yang berurutan.
`subtree_size` dihitung saat kembali naik selama pemindaian. Formatnya berversi; setiap perubahan
tata letak menaikkan `FORMAT_VERSION`.

## Alur data

```
scan → pre-order nodes → snapshot → query engine (mmap) → JSON-RPC → REST/SSE → browser
```

Server mengawasi daemon core melalui soket Unix dan meneruskan progres ke browser melalui SSE.
