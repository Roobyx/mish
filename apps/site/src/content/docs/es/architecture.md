---
title: Arquitectura
description: Núcleo en Rust, servidor en TypeScript y el formato del índice.
---

mish está dividido en un límite entre procesos versionado.

| Componente           | Lenguaje                     | Responsabilidad                                                                    |
| -------------------- | ---------------------------- | ---------------------------------------------------------------------------------- |
| `mish-core`      | Rust                         | Escáner, índice (instantáneas + columnas), motor de consultas, recopilador de Docker |
| `mish-cli`       | Rust                         | Binario `mish` y el `daemon` JSON-RPC sobre UDS                                |
| `mish-ipc`       | Rust                         | Tipos del protocolo: la única fuente de verdad                                     |
| `apps/server`        | TypeScript (Bun + Hono)      | REST/SSE, orquestación, servicio de archivos estáticos                             |
| `apps/web`           | TypeScript (Svelte 5 + Vite) | Mapa de árbol y todas las visualizaciones                                          |
| `packages/api-types` | TypeScript                   | Tipos de transferencia compartidos que replican `mish-ipc`                     |

## Formato del índice (v1)

Una instantánea es una carpeta:

```
snapshots/<id>/
  manifest.json   # metadata, stats, extension table, errors
  nodes.bin       # fixed-size node records; id = index (pre-order)
  names.bin       # concatenated names
  subtree.bin     # u32 subtree size per node
```

Los nodos se emiten en preorden, así que cada subárbol es un rango contiguo de ids. `subtree_size`
se calcula durante el escaneo, al volver hacia arriba. El formato está versionado; cualquier cambio
de estructura incrementa `FORMAT_VERSION`.

## Flujo de datos

```
scan → pre-order nodes → snapshot → query engine (mmap) → JSON-RPC → REST/SSE → browser
```

El servidor supervisa el daemon del núcleo a través de un socket Unix y retransmite el progreso a los
navegadores mediante SSE.
