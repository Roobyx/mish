---
title: Architektur
description: Rust-Kern, TypeScript-Server und das Indexformat.
---

mish ist an einer versionierten Prozessgrenze aufgeteilt.

| Komponente           | Sprache                      | Aufgabe                                                                  |
| -------------------- | ---------------------------- | ------------------------------------------------------------------------ |
| `mish-core`          | Rust                         | Scanner, Index (Snapshots + Spalten), Abfrage-Engine, Docker-Collector   |
| `mish-cli`           | Rust                         | `mish`-Binärdatei und der UDS-JSON-RPC-`daemon`                          |
| `mish-ipc`           | Rust                         | Protokolltypen — die einzige maßgebliche Quelle                          |
| `apps/server`        | TypeScript (Bun + Hono)      | REST/SSE, Orchestrierung, Auslieferung statischer Dateien                |
| `apps/web`           | TypeScript (Svelte 5 + Vite) | Treemap und alle Visualisierungen                                        |
| `packages/api-types` | TypeScript                   | Gemeinsame Wire-Typen, die `mish-ipc` spiegeln                           |

## Indexformat (v1)

Ein Snapshot ist ein Ordner:

```
snapshots/<id>/
  manifest.json   # metadata, stats, extension table, errors
  nodes.bin       # fixed-size node records; id = index (pre-order)
  names.bin       # concatenated names
  subtree.bin     # u32 subtree size per node
```

Knoten werden in Pre-Order ausgegeben, daher ist jeder Teilbaum ein zusammenhängender ID-Bereich.
`subtree_size` wird beim Scan auf dem Rückweg nach oben berechnet. Das Format ist versioniert; jede
Änderung am Layout erhöht `FORMAT_VERSION`.

## Datenfluss

```
scan → pre-order nodes → snapshot → query engine (mmap) → JSON-RPC → REST/SSE → browser
```

Der Server überwacht den Kern-Daemon über einen Unix-Socket und leitet den Fortschritt per SSE an die
Browser weiter.
