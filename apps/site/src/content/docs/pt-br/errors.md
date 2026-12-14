---
title: Erros
description: Todos os códigos de erro do mish, o que significam e como corrigi-los.
---

Toda falha da API retorna o mesmo envelope JSON:

```json
{
  "error": "forbidden_host",
  "message": "The Host header \"mish.lan\" is not in the allowed list. Add mish.lan to MISH_ALLOWED_HOSTS, or use * behind a proxy that rewrites Host.",
  "docs": "https://mish.example/errors/#forbidden_host"
}
```

- `error` é um código de máquina estável. Use-o nas suas condições em vez da mensagem.
- `message` explica o que aconteceu e geralmente cita o valor problemático.
- `docs` leva à seção abaixo correspondente a esse código.

O link `docs` vem de `MISH_DOCS_URL`. Por padrão, ele aponta para esta página no GitHub; defina-o para o site
da sua documentação (por exemplo `https://mish.example`) para que os links abram a página renderizada. Uma URL direta de página também é
aceita.

## Acesso e autenticação

### unauthorized

**401.** Não há token bearer, ou o token não corresponde ao token do servidor (`MISH_AUTH_TOKEN` ou o
`<dataDir>/auth-token` gerado).

Envie `Authorization: Bearer <token>` em todos os endpoints, exceto `/api/v1/health`. Se você não definiu
`MISH_AUTH_TOKEN`, o mish gerou um em `<dataDir>/auth-token`; leia-o com
`docker compose exec mish cat /data/auth-token`.

### forbidden_host

**403.** O cabeçalho `Host` da requisição não está na lista de permissões. Esta é a proteção contra DNS rebinding,
e ela diz respeito à URL com que você abriu o mish, não ao caminho que você varre.

A lista de permissões sempre contém `localhost`, `127.0.0.1` e `[::1]`, mais cada entrada de
`MISH_ALLOWED_HOSTS`, mais o endereço de escuta quando `MISH_BIND` é um IP concreto. Um endereço curinga como
`0.0.0.0:9543` não acrescenta nada, então clientes da rede local são rejeitados até que você liste o nome ou IP que eles usam.

Adicione o nome de host ou o IP usado pelo navegador a `MISH_ALLOWED_HOSTS`, sem esquema nem porta:

```bash
MISH_ALLOWED_HOSTS=192.168.1.50,mish.lan
```

Use `MISH_ALLOWED_HOSTS=*` quando um proxy reverso ou o roteador de uma loja de apps reescrever o `Host`; o token bearer
e as verificações de Origin continuam valendo. A mensagem de erro cita o host rejeitado.

### cross_site_request

**403.** A requisição trouxe um `Sec-Fetch-Site` diferente de `same-origin`/`none`. Requisições não seguras só são
aceitas a partir da interface do mish na mesma origem. Abra a interface diretamente em vez de chamar a API
a partir do JavaScript de outro site.

### invalid_origin

**403.** O cabeçalho `Origin` não é uma URL válida. Geralmente é um proxy que reescreve ou remove
cabeçalhos. Verifique a configuração do proxy, ou defina `MISH_TRUST_PROXY=true` somente quando esse proxy for
confiável para definir os cabeçalhos de encaminhamento.

### cross_origin_request

**403.** O host de `Origin` não corresponde ao `Host` da requisição. Abra a interface no mesmo nome de host em que a API
é servida. Atrás de um proxy que reescreve o `Host`, adicione o nome de host público a `MISH_ALLOWED_HOSTS`
e defina `MISH_TRUST_PROXY=true`.

### unsupported_media_type

**415.** Uma requisição `POST`/`PUT`/`PATCH`/`DELETE` não usou `Content-Type: application/json`. Envie o
tipo de conteúdo JSON, mesmo com o corpo vazio.

### rate_limited

**429.** Mais de 600 requisições por minuto de um mesmo token, cliente encaminhado ou do bucket local. Aguarde
e tente novamente. Atrás de um proxy, defina `MISH_TRUST_PROXY=true` para que os buckets sejam por cliente em vez de compartilhados.
Os contadores ficam em memória e são zerados ao reiniciar.

### payload_too_large

**413.** O corpo da requisição excedeu `MISH_MAX_BODY_BYTES` (padrão 1 MiB). Aumente o limite apenas se você
realmente enviar corpos maiores; varreduras são iniciadas com caminhos, não com o conteúdo de arquivos.

## Validação de requisições

### not_found

**404.** Nenhuma rota corresponde ao caminho, ou o id da varredura/instantâneo não existe. Liste as varreduras com
`GET /api/v1/scans` e use um id atual.

### docker_disabled

**404.** A integração com Docker está desativada. Defina `MISH_DOCKER=true` e verifique se o contêiner consegue alcançar o
proxy de socket somente GET em `DOCKER_HOST`.

### invalid_json

**400.** O corpo da requisição não é um JSON válido. Procure vírgulas sobrando, chaves sem aspas e um corpo que
foi enviado como dados de formulário.

### invalid_roots

**400.** `roots` deve ser um array de 1 a 32 strings não vazias, cada uma com no máximo 4096 caracteres. Envie os
caminhos do contêiner a varrer, por exemplo `{ "roots": ["/host"] }`.

### invalid_cron

**400.** `cron` deve ser uma expressão de 5 campos: minuto hora dia-do-mês mês dia-da-semana. Por exemplo,
`0 3 * * *` executa diariamente às 03:00.

### invalid_enabled

**400.** `enabled` deve ser um booleano, não a string `"true"`.

### invalid_export_format

**400.** O parâmetro de consulta `format` da exportação deve ser `csv` ou `json`.

### invalid_keep

**400.** `keep` deve ser um número. É a quantidade de instantâneos mais recentes a manter durante a coleta de lixo.

### invalid_docker_overlay_request

**400.** `/api/v1/docker/overlay-contents` exige os dois parâmetros de consulta `scan` e
`container`.

## Núcleo e varreduras

### invalid_params

**400.** O núcleo rejeitou os parâmetros da requisição. A mensagem indica o problema específico:
- `scan roots are not configured; set MISH_ROOTS` — nenhuma raiz utilizável está montada; consulte
  [configuração](/pt-br/configuration/).
- `root '…' is outside the configured MISH_ROOTS` — o caminho não está sob uma raiz permitida.
- `invalid root '…'` — o caminho não existe ou não pode ser resolvido dentro do contêiner.
- `too many concurrent scans` — aguarde uma varredura em andamento terminar (o limite é 4).
- `too many exclusions` ou `exclusion is longer than …` — reduza a quantidade ou o tamanho dos padrões.
- `docker integration is disabled` — defina `MISH_DOCKER=true`.

### conflict

**409.** O núcleo está ocupado ou a operação conflita com uma varredura ativa. Tente novamente quando a varredura
terminar.

### unsupported_format

**422.** O instantâneo foi gravado com um formato de índice que esta build não suporta, geralmente após um
downgrade. Varra o caminho novamente ou remova o instantâneo antigo.

### method_not_found

**502.** O núcleo não implementa um método que o servidor chamou, o que significa que os binários do servidor e do núcleo
estão em versões diferentes. Implante versões correspondentes; a imagem do contêiner inclui os dois.

### parse_error

**502.** O núcleo retornou uma resposta que o servidor não conseguiu interpretar. Verifique nos logs do núcleo se houve uma falha ou
saída intercalada; versões diferentes de servidor/núcleo também podem causar isso.

### invalid_request

**502.** O servidor enviou ao núcleo uma requisição JSON-RPC malformada. Isso é um bug ou uma incompatibilidade de versões;
colete as versões do servidor e do núcleo em `GET /api/v1/version` e os logs.

### core_unavailable

**502.** O servidor não conseguiu alcançar o daemon do núcleo pelo socket Unix. Verifique se `MISH_CORE_BIN`
aponta para o binário `mish`, se `MISH_CORE_SOCKET` corresponde ao socket em que o daemon escuta e se o diretório
de dados é gravável. Um daemon que falhou é reiniciado automaticamente; procure nos logs do contêiner por
`core exited; restarting`.

### too_many_streams

**503.** Há mais de `MISH_MAX_SSE` (padrão 32) fluxos de progresso abertos. Feche outra guia de varredura ou
aumente `MISH_MAX_SSE`.

### scheduler_unavailable

**503.** O servidor iniciou sem o agendador. Reinicie o servidor; se persistir, informe as versões do
servidor e do núcleo obtidas em `GET /api/v1/version`.

### internal_error

**500.** Um erro inesperado do servidor. A resposta omite os detalhes de propósito; leia a linha do log do servidor
que começa com `"level":"error"` e informe-a junto com a versão obtida em
`GET /api/v1/version`.

## Falhas da CLI

### cli

O `mish` imprime `error: <message>` e um link `docs:` no stderr, ou `{ "ok": false, "error": …,
"docs": … }` com `--json`. A mensagem indica a etapa que falhou; as causas comuns são:
- **Instantâneo não encontrado** — o id não existe ou ainda não há nenhum instantâneo concluído. Execute
  `mish snapshots list` ou passe `--snapshot <id>`.
- **Diretório de dados sem permissão de leitura ou escrita** — verifique `MISH_DATA_DIR` (padrão `./data`) e suas
  permissões.
- **Raiz ou exclusão inválida** — o caminho precisa existir e estar sob `MISH_ROOTS`; os globs precisam ser válidos.
- **Núcleo não está em execução** — `mish daemon` precisa estar escutando em `MISH_CORE_SOCKET` para os comandos que
  chamam o daemon.

A base do link vem de `MISH_DOCS_URL`, a mesma variável que o servidor usa.

## Inicialização e configuração

Estas mensagens são impressas no log do contêiner ou no stderr do processo, em vez de retornadas como erros da API.

### `could not persist API token to …`

O diretório de dados não é gravável. Monte um volume gravável em `MISH_DATA_DIR` (os arquivos compose usam
`/data`) ou defina você mesmo o `MISH_AUTH_TOKEN`.

### `core spawn failed: …` or `core exited; restarting`

O servidor não consegue iniciar o binário do núcleo. Confirme que `MISH_CORE_BIN` existe e é executável, que o
diretório do socket existe e que o processo tem memória suficiente. O servidor espera e tenta novamente,
mas a API continua em `core_unavailable` até o daemon estar em execução.

### `no usable MISH_ROOTS; all scan requests will be rejected`

Nenhuma das raízes configuradas existe dentro do contêiner. Defina `MISH_ROOTS` como um caminho montado, por exemplo
`/host`, e verifique se o sistema de arquivos do host está montado como somente leitura nesse caminho.

### `MISH_DATA_DIR is empty`

O núcleo se recusa a iniciar sem um diretório de dados. Defina `MISH_DATA_DIR` (o compose define `/data`).

### Endereço já em uso

Outro processo está usando a porta. Altere `MISH_PORT` (lado do host) ou `MISH_BIND` (lado do contêiner), ou
encerre o outro processo.

## Veja também

- [Configuração](/pt-br/configuration/) para todas as variáveis `MISH_*`.
- [Segurança](/pt-br/security/) para o modelo de token, Host e proxy.
- [Solução de problemas](/pt-br/troubleshooting/) para correções a partir do sintoma.
