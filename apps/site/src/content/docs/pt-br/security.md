---
title: Segurança e privacidade
description: Varredura somente leitura, autenticação por token, Docker com privilégio mínimo e validação de caminhos.
---

## Varredura somente leitura

O mish nunca exclui, move ou modifica os arquivos varridos. As únicas gravações vão para o próprio diretório
de dados (instantâneos e o catálogo).

O gerenciamento de instantâneos é destrutivo para os **dados do aplicativo**, não para os arquivos varridos: `DELETE
/api/v1/scans/:id`, `POST /api/v1/gc` e `mish snapshots delete|gc` removem instantâneos. Proteja
a API de acordo.

## Autenticação e exposição na rede

Por padrão, o servidor escuta em `127.0.0.1:9543`. Um endereço de loopback pode funcionar sem autenticação; qualquer
outro endereço exige um token. Se `MISH_AUTH_TOKEN` não estiver definido, o servidor gera um e o persiste
em `<dataDir>/auth-token` (modo `0600`). Defina o seu próprio token para ter um acesso estável.

Por padrão, os arquivos compose publicam apenas no loopback, mas o contêiner escuta em `0.0.0.0:9543`
para que o Docker possa encaminhar a porta. Como esse endereço não é de loopback, a primeira visita pede o
token gerado; leia-o com:

```bash
docker compose exec mish cat /data/auth-token
```

Para acesso pela rede local:

1. Defina `MISH_PUBLISH_ADDR=0.0.0.0` e `MISH_BIND=0.0.0.0:9543`.
2. Defina um `MISH_AUTH_TOKEN` forte (`openssl rand -hex 32`). A API exige
   `Authorization: Bearer <token>`.
3. Defina `MISH_ALLOWED_HOSTS` com o nome de host/IP que os clientes usam.
4. Termine o TLS em um proxy reverso. Defina `MISH_TRUST_PROXY=true` somente quando esse proxy for
   confiável para definir `X-Forwarded-Host`/`X-Forwarded-For`.

A API também rejeita requisições não seguras de origem cruzada e corpos POST/PUT/PATCH que não sejam JSON, e aplica uma
lista de permissões de Host para reduzir o risco de DNS rebinding. O endpoint de integridade continua sem autenticação para o
healthcheck do contêiner.

## Validação de caminhos

`MISH_ROOTS` é uma lista de permissões. O núcleo canonicaliza cada raiz de varredura solicitada (resolvendo
links simbólicos) e rejeita tudo o que não seja igual a uma raiz permitida ou esteja abaixo dela. Sem raízes
configuradas, as varreduras são rejeitadas. Mantenha a lista o mais restrita possível.

## Permissões

O núcleo precisa de acesso amplo de **leitura** ao sistema de arquivos varrido. O contêiner roda como o
usuário sem privilégios `mish`, apenas com `CAP_DAC_READ_SEARCH`; os sistemas de arquivos do host são montados
como somente leitura. Não adicione capabilities de escrita nem monte caminhos do host como leitura e escrita.

## Docker

Apenas requisições `GET` são enviadas à API do Docker Engine. Os arquivos compose encaminham o app por um
proxy de socket somente GET (`POST=0`); o proxy é o único serviço que acessa o `docker.sock`. Defina
`MISH_DOCKER=false` para desativar totalmente a integração com Docker.

Montar o `docker.sock` como somente leitura **não** impede escritas na API: `:ro` protege apenas o
inode do socket. O proxy é o controle de verdade.

## Sem telemetria

Não há chamadas de rede externas em execução. O mish funciona totalmente offline.

## Como relatar uma vulnerabilidade

Relate problemas de segurança de forma privada aos mantenedores, em vez de abrir uma issue pública.
Inclua a versão, o formato da implantação e uma reprodução mínima. Consulte o `SECURITY.md` no
repositório para conhecer a política de divulgação atual.
