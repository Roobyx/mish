---
title: Referência da CLI
description: Os comandos do mish, com JSON em primeiro lugar e somente leitura.
---

Todo comando aceita `--json` e grava um objeto JSON no stdout. Flags globais: `--data-dir`,
`--snapshot`.

| Comando                        | Finalidade                                                                                                                        |
| ------------------------------ | --------------------------------------------------------------------------------------------------------------------------------- |
| `mish scan <path...>`      | Varrer e indexar caminhos (`--incremental`, `--one-file-system`, `--follow-symlinks`, `--exclude <glob>`, `--apparent`, `--threads N`) |
| `mish daemon`              | Executar o daemon JSON-RPC via socket Unix (`--socket`, `--data-dir`)                                                             |
| `mish ls [path]`           | Listar filhos (`--sort`, `--limit`)                                                                                               |
| `mish du [path]`           | Tamanhos de subárvores (`--depth`, `--apparent`)                                                                                  |
| `mish top [path]`          | Maiores entradas (`-n`, `--kind`, `--metric alloc\|apparent\|items`)                                                              |
| `mish find [path]`         | Filtrar por `--size`, `--mtime`, `--ext`, `--owner`, `--dupe`                                                                     |
| `mish tree [path]`         | Imprimir a hierarquia (`--depth`)                                                                                                 |
| `mish tui [path]`          | Navegar pelos filhos como barras proporcionais (`--limit`, `--metric`, `--sort`)                                                  |
| `mish ext [path]`          | Detalhamento por extensão                                                                                                         |
| `mish diff <a> <b>`        | Crescimento/redução entre instantâneos                                                                                            |
| `mish docker`              | Contêineres, tamanhos, montagens (`--stats`)                                                                                      |
| `mish export <snap>`       | Exportar (`--format csv\|json`)                                                                                                   |
| `mish snapshots`           | `list`, `delete <id>`, `gc --keep N`                                                                                              |
| `mish config`              | `get`, `set <key> <value>`                                                                                                        |
| `mish completions <shell>` | Autocompletar do shell                                                                                                            |

## Métricas

- **alocado** (`sizeAlloc`) — blocos efetivamente consumidos (`st_blocks * 512`); o padrão.
- **aparente** (`sizeApparent`) — tamanho lógico do arquivo.

Arquivos com hardlinks contam uma única vez nos totais alocados; arquivos esparsos informam as duas métricas.

## Visualização no terminal

`mish tui [path]` é a visualização interativa no terminal: ela exibe os filhos de um caminho como
barras proporcionais e lê um comando por linha, então funciona via SSH, dentro de um pipe e em
terminais sem camada termios. Uma linha vazia avança uma página; um número sozinho abre aquele filho.

```text
<enter> | j   page down        k        page up
u | ..        go to the parent g        go to the snapshot root
o | <n>       open child n     s        cycle the sort order
m             cycle the metric + | -    wider / narrower bars
q             quit
```

`--json` emite uma página como JSON e encerra, então a mesma visualização pode ser usada em scripts.

## Exemplos

```bash
mish scan / --json
mish top / -n 25 --metric alloc --json
mish find / --size +1G --mtime -180d --json
mish diff <older> <newer> --json
mish snapshots gc --keep 3 --json
```
