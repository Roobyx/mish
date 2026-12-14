---
title: CLI-Referenz
description: Die Befehle von mish, JSON-first und schreibgeschützt.
---

Jeder Befehl akzeptiert `--json` und schreibt ein einzelnes JSON-Objekt nach stdout. Globale Flags:
`--data-dir`, `--snapshot`.

| Befehl                     | Zweck                                                                                                                                       |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `mish scan <path...>`      | Pfade scannen und indexieren (`--incremental`, `--one-file-system`, `--follow-symlinks`, `--exclude <glob>`, `--apparent`, `--threads N`)   |
| `mish daemon`              | Den JSON-RPC-Daemon über Unix-Socket starten (`--socket`, `--data-dir`)                                                                     |
| `mish ls [path]`           | Untereinträge auflisten (`--sort`, `--limit`)                                                                                               |
| `mish du [path]`           | Teilbaumgrößen (`--depth`, `--apparent`)                                                                                                    |
| `mish top [path]`          | Größte Einträge (`-n`, `--kind`, `--metric alloc\|apparent\|items`)                                                                         |
| `mish find [path]`         | Filtern nach `--size`, `--mtime`, `--ext`, `--owner`, `--dupe`                                                                              |
| `mish tree [path]`         | Die Hierarchie ausgeben (`--depth`)                                                                                                         |
| `mish tui [path]`          | Untereinträge als größenproportionale Balken durchsuchen (`--limit`, `--metric`, `--sort`)                                                  |
| `mish ext [path]`          | Aufschlüsselung nach Dateiendung                                                                                                            |
| `mish diff <a> <b>`        | Wachstum/Schrumpfung zwischen Snapshots                                                                                                     |
| `mish docker`              | Container, Größen, Einhängepunkte (`--stats`)                                                                                               |
| `mish export <snap>`       | Exportieren (`--format csv\|json`)                                                                                                          |
| `mish snapshots`           | `list`, `delete <id>`, `gc --keep N`                                                                                                        |
| `mish config`              | `get`, `set <key> <value>`                                                                                                                  |
| `mish completions <shell>` | Shell-Vervollständigungen                                                                                                                   |

## Metriken

- **allocated** (`sizeAlloc`, belegt) — tatsächlich verbrauchte Blöcke (`st_blocks * 512`); der
  Standard.
- **apparent** (`sizeApparent`, scheinbar) — logische Dateigröße.

Hardlinks werden für belegte Summen nur einmal gezählt; Sparse-Dateien melden beide Metriken.

## Terminalansicht

`mish tui [path]` ist die interaktive Terminalansicht: Sie stellt die Untereinträge eines Pfads als
größenproportionale Balken dar und liest jeweils einen Zeilenbefehl, sodass sie über SSH, in einer
Pipe und auf Terminals ohne termios-Schicht funktioniert. Eine leere Zeile blättert nach unten; eine
bloße Zahl öffnet den entsprechenden Untereintrag.

```text
<enter> | j   page down        k        page up
u | ..        go to the parent g        go to the snapshot root
o | <n>       open child n     s        cycle the sort order
m             cycle the metric + | -    wider / narrower bars
q             quit
```

`--json` gibt eine Seite als JSON aus und beendet sich, sodass sich dieselbe Ansicht skripten lässt.

## Beispiele

```bash
mish scan / --json
mish top / -n 25 --metric alloc --json
mish find / --size +1G --mtime -180d --json
mish diff <older> <newer> --json
mish snapshots gc --keep 3 --json
```
