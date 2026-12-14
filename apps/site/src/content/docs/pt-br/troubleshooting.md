---
title: Solução de problemas
description: Corrija uma visualização do Docker vazia, uma porta já em uso, uma varredura com falha e um instantâneo ausente.
---

Todo erro da API tem um código estável, uma mensagem legível e um link para a correção. A lista completa está em
[Erros](/pt-br/errors/); esta página cobre os casos comuns, a partir do sintoma.

## A visualização do Docker está vazia

O socket do Docker não está acessível. Verifique se o `docker-socket-proxy` está em execução e se
`DOCKER_HOST` aponta para ele (`tcp://docker-socket-proxy:2375`). O suporte a Docker rootless e Podman é
de melhor esforço.

## As varreduras deixam arquivos de fora

O núcleo não tem permissão de leitura em algumas pastas. Execute-o como root ou conceda
`CAP_DAC_READ_SEARCH`. Entradas ilegíveis são registradas como erros e a varredura continua; verifique a
contagem de `errors` do instantâneo.

## O núcleo aparece como "ocioso"

O servidor ainda não se conectou ao daemon. Confirme que `MISH_CORE_SOCKET` corresponde ao socket
em que o daemon escuta e que `MISH_CORE_BIN` aponta para o binário `mish`.

## A porta do site já está em uso

Defina `MISH_SITE_PORT` como uma porta livre no host (a porta canônica é 3000).

## Os tamanhos diferem do `du`

Por padrão, o mish informa o tamanho **alocado** (`st_blocks * 512`) e conta hardlinks uma única vez.
Compare com o `du` (também alocado e ciente de hardlinks), e não com `du --apparent-size`. Arquivos esparsos
informam as duas métricas.

## Redefinir o índice

Pare a stack e remova o volume de dados; depois, varra novamente. O mish nunca toca nos arquivos varridos.
