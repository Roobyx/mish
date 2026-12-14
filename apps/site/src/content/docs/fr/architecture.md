---
title: Architecture
description: Moteur Rust, serveur TypeScript et format d’index.
---

mish est découpé au niveau d’une frontière entre processus versionnée.

| Composant            | Langage                      | Rôle                                                                              |
| -------------------- | ---------------------------- | --------------------------------------------------------------------------------- |
| `mish-core`          | Rust                         | Moteur d’analyse, index (instantanés + colonnes), moteur de requêtes, collecteur Docker |
| `mish-cli`           | Rust                         | Binaire `mish` et le `daemon` JSON-RPC sur socket Unix (UDS)                       |
| `mish-ipc`           | Rust                         | Types du protocole — l’unique source de vérité                                    |
| `apps/server`        | TypeScript (Bun + Hono)      | REST/SSE, orchestration, service des fichiers statiques                           |
| `apps/web`           | TypeScript (Svelte 5 + Vite) | Compartimentage et toutes les visualisations                                      |
| `packages/api-types` | TypeScript                   | Types d’échange partagés reflétant `mish-ipc`                                      |

## Format d’index (v1)

Un instantané est un dossier :

```
snapshots/<id>/
  manifest.json   # metadata, stats, extension table, errors
  nodes.bin       # fixed-size node records; id = index (pre-order)
  names.bin       # concatenated names
  subtree.bin     # u32 subtree size per node
```

Les nœuds sont émis en préordre, si bien que chaque sous-arbre occupe une plage d’identifiants
contiguë. `subtree_size` est calculé à la remontée pendant l’analyse. Le format est versionné ;
toute modification de structure incrémente `FORMAT_VERSION`.

## Flux de données

```
scan → pre-order nodes → snapshot → query engine (mmap) → JSON-RPC → REST/SSE → browser
```

Le serveur supervise le démon du moteur via un socket Unix et relaie la progression aux navigateurs par SSE.
