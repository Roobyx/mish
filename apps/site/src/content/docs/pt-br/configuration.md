---
title: Configuração
description: Todas as variáveis de ambiente, portas, montagens e opções de varredura, com padrão e finalidade.
---

## Variáveis de ambiente

| Variável              | Padrão                                   | Finalidade                                                                    |
| --------------------- | ---------------------------------------- | ----------------------------------------------------------------------------- |
| `MISH_DATA_DIR`       | `./data`                                 | Catálogo, instantâneos e journal                                              |
| `MISH_BIND`           | `127.0.0.1:9543`                         | Endereço de escuta do servidor; fora do loopback exige um token               |
| `MISH_AUTH_TOKEN`     | —                                        | Token bearer exigido pela API (obrigatório para endereços fora do loopback)   |
| `MISH_ALLOWED_HOSTS`  | `localhost,127.0.0.1,[::1]`              | Cabeçalhos `Host` aceitos (proteção contra DNS rebinding)                     |
| `MISH_TRUST_PROXY`    | `false`                                  | Confiar em `X-Forwarded-Host`/`X-Forwarded-For` de um proxy reverso           |
| `MISH_MAX_SSE`        | `32`                                     | Máximo de fluxos SSE de progresso simultâneos                                 |
| `MISH_MAX_BODY_BYTES` | `1048576`                                | Tamanho máximo do corpo JSON da requisição                                    |
| `MISH_DOCS_URL`       | Página de erros no GitHub                | URL base ou de página da documentação usada no link `docs` dos erros (`/errors/#<code>`) |
| `MISH_CORE_SOCKET`    | `/tmp/mish.sock`                         | Socket Unix do daemon do núcleo                                               |
| `MISH_CORE_BIN`       | —                                        | Caminho do binário `mish` que o servidor supervisiona                         |
| `MISH_ROOTS`          | —                                        | Lista canônica de raízes permitidas para varredura (separadas por vírgula); vazia rejeita varreduras |
| `MISH_DOCKER`         | `false`                                  | Habilita a integração com Docker (também controla o coletor do núcleo)        |
| `MISH_WEB_DIR`        | —                                        | Diretório com os arquivos compilados da SPA a servir                          |
| `MISH_DOCKER_SOCKET`  | `$DOCKER_HOST` ou `/var/run/docker.sock` | Endpoint do Docker (`unix://`, `tcp://`)                                      |
| `DOCKER_HOST`         | —                                        | Endpoint do Docker usado quando `MISH_DOCKER_SOCKET` não está definido        |

O Compose também lê `MISH_PUBLISH_ADDR` (padrão `127.0.0.1`), `MISH_PORT` e
`MISH_SITE_PORT`.

## Autenticação

Defina `MISH_AUTH_TOKEN` e envie `Authorization: Bearer <token>` em todas as requisições à API, exceto
`/api/v1/health`. O cliente web pede o token uma vez por guia e o guarda no `sessionStorage`;
ele nunca é colocado em uma URL. Se um endereço fora do loopback não tiver token, o servidor gera um e o grava
em `<dataDir>/auth-token` (modo `0600`). Um proxy reverso pode fornecer a própria autenticação
no lugar.

## Opções de varredura

`incremental`, `oneFileSystem` (padrão true), `followSymlinks`, `exclusions` (globs no estilo gitignore),
`ignoreFiles`, `threads`, `allocated` (padrão true).

Os limites são aplicados no servidor e no núcleo: no máximo 32 raízes, 128 exclusões, 4 varreduras simultâneas,
10 mil resultados por consulta, profundidade 32 e um teto de 100 mil itens na exportação.

## Instantâneos e GC

Cada varredura produz um instantâneo imutável. `snapshots gc --keep N` (ou `POST /api/v1/gc`) exclui
os instantâneos concluídos além dos N mais recentes. Backup dos dados = copiar `blocks/` (quando existir),
`snapshots/` e `catalog.db`.
