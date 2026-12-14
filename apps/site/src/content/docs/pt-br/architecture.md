---
title: Arquitetura
description: Núcleo em Rust, servidor em TypeScript e o formato do índice.
---

O mish é dividido por uma fronteira de processos versionada.

| Componente           | Linguagem                    | Responsabilidade                                                          |
| -------------------- | ---------------------------- | ------------------------------------------------------------------------- |
| `mish-core`      | Rust                         | Scanner, índice (instantâneos + colunas), mecanismo de consultas, coletor do Docker |
| `mish-cli`       | Rust                         | Binário `mish` e o `daemon` JSON-RPC via UDS                          |
| `mish-ipc`       | Rust                         | Tipos do protocolo — a única fonte da verdade                             |
| `apps/server`        | TypeScript (Bun + Hono)      | REST/SSE, orquestração, entrega de arquivos estáticos                     |
| `apps/web`           | TypeScript (Svelte 5 + Vite) | Mapa de árvore e todas as visualizações                                   |
| `packages/api-types` | TypeScript                   | Tipos de transmissão compartilhados que espelham `mish-ipc`           |

## Formato do índice (v1)

Um instantâneo é um diretório:

```
snapshots/<id>/
  manifest.json   # metadata, stats, extension table, errors
  nodes.bin       # fixed-size node records; id = index (pre-order)
  names.bin       # concatenated names
  subtree.bin     # u32 subtree size per node
```

Os nós são emitidos em pré-ordem, então cada subárvore é um intervalo contíguo de ids. `subtree_size` é
calculado no caminho de volta durante a varredura. O formato é versionado; qualquer mudança de layout incrementa
`FORMAT_VERSION`.

## Fluxo de dados

```
scan → pre-order nodes → snapshot → query engine (mmap) → JSON-RPC → REST/SSE → browser
```

O servidor supervisiona o daemon do núcleo por um socket Unix e repassa o progresso aos navegadores via SSE.
