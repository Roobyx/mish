---
title: Referencia de la CLI
description: Los comandos de mish, con JSON primero y en solo lectura.
---

Todos los comandos aceptan `--json` y escriben un objeto JSON en stdout. Opciones globales:
`--data-dir`, `--snapshot`.

| Comando                        | Función                                                                                                                                       |
| ------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------- |
| `mish scan <path...>`      | Escanear e indexar rutas (`--incremental`, `--one-file-system`, `--follow-symlinks`, `--exclude <glob>`, `--apparent`, `--threads N`)          |
| `mish daemon`              | Ejecutar el daemon JSON-RPC sobre socket Unix (`--socket`, `--data-dir`)                                                                      |
| `mish ls [path]`           | Listar elementos secundarios (`--sort`, `--limit`)                                                                                            |
| `mish du [path]`           | Tamaños de subárboles (`--depth`, `--apparent`)                                                                                               |
| `mish top [path]`          | Entradas más grandes (`-n`, `--kind`, `--metric alloc\|apparent\|items`)                                                                      |
| `mish find [path]`         | Filtrar por `--size`, `--mtime`, `--ext`, `--owner`, `--dupe`                                                                                 |
| `mish tree [path]`         | Imprimir la jerarquía (`--depth`)                                                                                                             |
| `mish tui [path]`          | Explorar los elementos secundarios como barras proporcionales (`--limit`, `--metric`, `--sort`)                                               |
| `mish ext [path]`          | Desglose por extensión                                                                                                                        |
| `mish diff <a> <b>`        | Crecimiento/reducción entre instantáneas                                                                                                      |
| `mish docker`              | Contenedores, tamaños, montajes (`--stats`)                                                                                                   |
| `mish export <snap>`       | Exportar (`--format csv\|json`)                                                                                                               |
| `mish snapshots`           | `list`, `delete <id>`, `gc --keep N`                                                                                                          |
| `mish config`              | `get`, `set <key> <value>`                                                                                                                    |
| `mish completions <shell>` | Autocompletado del shell                                                                                                                      |

## Métricas

- **asignado** (`sizeAlloc`): bloques realmente ocupados (`st_blocks * 512`); es el valor predeterminado.
- **aparente** (`sizeApparent`): tamaño lógico del archivo.

Los archivos con enlaces físicos se cuentan una sola vez en los totales asignados; los archivos
dispersos informan ambas métricas.

## Vista de terminal

`mish tui [path]` es la vista de terminal interactiva: muestra los elementos secundarios de una ruta
como barras proporcionales y lee un comando por línea, así que funciona por SSH, dentro de una
tubería y en terminales sin capa termios. Una línea vacía avanza una página; un número solo abre ese
elemento secundario.

```text
<enter> | j   page down        k        page up
u | ..        go to the parent g        go to the snapshot root
o | <n>       open child n     s        cycle the sort order
m             cycle the metric + | -    wider / narrower bars
q             quit
```

`--json` emite una página como JSON y termina, así que la misma vista se puede usar en scripts.

## Ejemplos

```bash
mish scan / --json
mish top / -n 25 --metric alloc --json
mish find / --size +1G --mtime -180d --json
mish diff <older> <newer> --json
mish snapshots gc --keep 3 --json
```
