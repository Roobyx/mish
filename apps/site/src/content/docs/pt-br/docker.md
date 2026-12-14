---
title: Integração com Docker
description: Tamanhos de contêineres, imagens e volumes, montagens e estatísticas ao vivo, somente leitura.
---

O mish conversa com a API do Docker Engine em modo **somente leitura** — apenas requisições `GET`, nunca uma alteração.

A integração é opcional. O proxy de socket só é necessário para as visualizações do Docker; a varredura e
todas as outras visualizações funcionam sem ele. Para rodar sem ele, remova o serviço `docker-socket-proxy`, defina
`MISH_DOCKER=false` e remova `DOCKER_HOST` e `depends_on` do `mish`.

## O que é coletado

| Origem                                | Dados                                                             |
| ------------------------------------- | ----------------------------------------------------------------- |
| `/containers/json?size=1`             | lista de contêineres, `SizeRw`, `SizeRootFs`, imagem, estado, labels |
| `/containers/{id}/json`               | montagens (tipo, origem, destino, RW)                             |
| `/containers/{id}/stats?stream=false` | CPU %, memória usada/limite, rede RX/TX, E/S de bloco             |
| `/images/json`, `/volumes`            | tamanhos de imagens e volumes                                     |

## Privilégio mínimo

Não monte o `docker.sock` no app. Os arquivos compose fornecidos executam o
[`tecnativa/docker-socket-proxy`](https://github.com/Tecnativa/docker-socket-proxy), somente GET, e apontam o
núcleo para ele:

```yaml
environment:
  DOCKER_HOST: tcp://docker-socket-proxy:2375
```

O proxy define `POST=0` (somente GET/HEAD) e `EVENTS=0`. Montar o socket com `:ro` não é uma barreira
contra escrita: o inode do socket fica somente leitura, mas um cliente conectado ainda pode enviar requisições à API. O
proxy é o controle.

Defina `MISH_DOCKER=false` para desativar totalmente a coleta do Docker; o núcleo não contatará o
endpoint e as rotas da API do Docker retornarão 404.

O coletor aceita endpoints `unix://`, `tcp://` e `http://`.

## Modos de falha

Sem socket, permissão negada ou Docker/Podman rootless → as visualizações do Docker indicam indisponibilidade e
todo o resto continua funcionando. O Docker nunca é obrigatório.
