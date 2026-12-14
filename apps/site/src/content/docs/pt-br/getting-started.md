---
title: Primeiros passos
description: Varra um sistema de arquivos e explore-o no navegador em poucos minutos.
---

O mish responde a uma pergunta, e rápido: **para onde foi o meu espaço em disco?** Ele varre e indexa
sistemas de arquivos em um instantâneo imutável e depois oferece um cliente web interativo e uma CLI com JSON em primeiro lugar.

## 1. Execute

```bash
docker compose up -d --build
```

- Cliente web + API: <http://localhost:9543>
- Página inicial + documentação: <http://localhost:3300>

Por padrão, o arquivo compose publica no loopback, monta um `docker-socket-proxy` somente GET e
executa o app como um usuário sem privilégios. O contêiner escuta em `0.0.0.0:9543` para que o Docker possa encaminhar a
porta, então a primeira visita pede o token da API gerado:

```bash
docker compose exec mish cat /data/auth-token
```

Defina `MISH_AUTH_TOKEN` para escolher o seu. Para acesso pela rede local, defina também
`MISH_ALLOWED_HOSTS`; consulte [Segurança](/pt-br/security/).

## 2. Varra algo

Abra o cliente web e clique em **Varrer**, ou use a API. As raízes precisam estar dentro de `MISH_ROOTS`
(o padrão é `/host`):

```bash
curl -s -X POST http://localhost:9543/api/v1/scans \
  -H 'content-type: application/json' \
  -d '{"roots":["/host/etc"]}'
```

Se `MISH_AUTH_TOKEN` estiver definido, adicione `-H "Authorization: Bearer $MISH_AUTH_TOKEN"`.

## 3. Explore

- **Mapa de árvore** — a área é o tamanho; clique em um retângulo para detalhar.
- **Explosão solar / Pingente / Bolhas** — outras leituras da mesma hierarquia.
- **Barras / Histograma / Extensões / Idade / Proprietários** — visualizações ordenadas e agregadas.
- **Docker** — tamanho por contêiner, montagens e estatísticas ao vivo.
- **Duplicatas / Diferenças** — candidatos à limpeza e crescimento entre dois instantâneos.

## Próximos passos

- [Instalação](/pt-br/installation/) — compose, Portainer, binário.
- [Guia da interface web](/pt-br/web-ui/) — todas as visualizações e modos de cor.
- [Referência da CLI](/pt-br/cli/) — todos os comandos.
