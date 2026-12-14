---
title: Référence CLI
description: Les commandes de mish, JSON d’abord et en lecture seule.
---

Chaque commande accepte `--json` et écrit un seul objet JSON sur stdout. Options globales : `--data-dir`,
`--snapshot`.

| Commande                       | Rôle                                                                                                                                          |
| ------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------- |
| `mish scan <path...>`          | Analyser et indexer des chemins (`--incremental`, `--one-file-system`, `--follow-symlinks`, `--exclude <glob>`, `--apparent`, `--threads N`) |
| `mish daemon`                  | Lancer le démon JSON-RPC sur socket Unix (`--socket`, `--data-dir`)                                                                           |
| `mish ls [path]`               | Lister les enfants (`--sort`, `--limit`)                                                                                                      |
| `mish du [path]`               | Tailles des sous-arbres (`--depth`, `--apparent`)                                                                                             |
| `mish top [path]`              | Plus grosses entrées (`-n`, `--kind`, `--metric alloc\|apparent\|items`)                                                                      |
| `mish find [path]`             | Filtrer par `--size`, `--mtime`, `--ext`, `--owner`, `--dupe`                                                                                 |
| `mish tree [path]`             | Afficher la hiérarchie (`--depth`)                                                                                                            |
| `mish tui [path]`              | Parcourir les enfants sous forme de barres proportionnelles (`--limit`, `--metric`, `--sort`)                                                 |
| `mish ext [path]`              | Répartition par extension                                                                                                                     |
| `mish diff <a> <b>`            | Croissance/réduction entre instantanés                                                                                                        |
| `mish docker`                  | Conteneurs, tailles, montages (`--stats`)                                                                                                     |
| `mish export <snap>`           | Exporter (`--format csv\|json`)                                                                                                               |
| `mish snapshots`               | `list`, `delete <id>`, `gc --keep N`                                                                                                          |
| `mish config`                  | `get`, `set <key> <value>`                                                                                                                    |
| `mish completions <shell>`     | Complétions du shell                                                                                                                          |

## Mesures

- **alloué** (`sizeAlloc`) — blocs réellement consommés (`st_blocks * 512`) ; c’est la valeur par défaut.
- **apparent** (`sizeApparent`) — taille logique du fichier.

Les fichiers liés en dur ne comptent qu’une fois dans les totaux alloués ; les fichiers creux indiquent les deux mesures.

## Vue terminal

`mish tui [path]` est la vue terminal interactive : elle affiche les enfants d’un chemin sous forme
de barres proportionnelles et lit une commande d’une ligne à la fois, ce qui lui permet de
fonctionner via SSH, dans un tube et sur des terminaux sans couche termios. Une ligne vide fait
défiler d’une page ; un simple nombre ouvre l’enfant correspondant.

```text
<enter> | j   page down        k        page up
u | ..        go to the parent g        go to the snapshot root
o | <n>       open child n     s        cycle the sort order
m             cycle the metric + | -    wider / narrower bars
q             quit
```

`--json` émet une page en JSON puis quitte, de sorte que la même vue est scriptable.

## Exemples

```bash
mish scan / --json
mish top / -n 25 --metric alloc --json
mish find / --size +1G --mtime -180d --json
mish diff <older> <newer> --json
mish snapshots gc --keep 3 --json
```
