---
title: Instalação
description: Docker compose, Portainer e execução a partir do código-fonte.
---

## Docker compose (recomendado)

```bash
git clone https://github.com/Roobyx/mish
cd mish
docker compose up -d --build
```

| Serviço               | Porta  | Finalidade                                                          |
| --------------------- | ------ | ------------------------------------------------------------------- |
| `mish`            | `9543` | API + cliente web (inclui o núcleo em Rust)                         |
| `mish-site`       | `3300` | Página inicial + documentação (canônica 3000; altere com `MISH_SITE_PORT`) |
| `docker-socket-proxy` | —      | Acesso à API do Docker somente GET (opcional, só para as visualizações do Docker) |

Os sistemas de arquivos do host são montados via bind como somente leitura, o app roda como um usuário sem privilégios, apenas com
`CAP_DAC_READ_SEARCH`, e nunca monta o `docker.sock` diretamente. Por padrão, a porta do app é publicada no
loopback. O contêiner escuta em `0.0.0.0:9543` para que o Docker possa encaminhar a porta; se nenhum
`MISH_AUTH_TOKEN` estiver definido, um token é gerado em `/data/auth-token`. Leia-o com
`docker compose exec mish cat /data/auth-token`.

`docker-socket-proxy` e `mish-site` são opcionais. O proxy só alimenta as visualizações do Docker; para removê-lo,
apague o serviço, defina `MISH_DOCKER=false` e remova `DOCKER_HOST` e `depends_on` do
`mish`. Com Podman ou Docker rootless não existe `/var/run/docker.sock`, então as visualizações do Docker ficam
indisponíveis de qualquer forma. O `mish-site` serve apenas esta documentação.

Para acesso pela rede local, defina `MISH_PUBLISH_ADDR=0.0.0.0`, `MISH_BIND=0.0.0.0:9543`, um
`MISH_AUTH_TOKEN` forte e `MISH_ALLOWED_HOSTS`; consulte [Segurança](/pt-br/security/).

## Portainer

Use `deploy/compose/portainer-stack.yml`: **Stacks → Add stack → colar/enviar → definir as variáveis de
ambiente → Deploy**. Consulte `deploy/compose/.env.example` para `MISH_PORT`,
`MISH_SITE_PORT`, `HOST_MOUNT`, `MISH_ROOTS`, `MISH_AUTH_TOKEN`,
`MISH_ALLOWED_HOSTS` e `DOCKER_HOST`.

## Binário da CLI

Cada [release no GitHub](https://github.com/Roobyx/mish/releases/latest) inclui binários estáticos para Linux
(musl) para `amd64` e `arm64`, com checksums `.sha256`: a mesma build que a imagem Docker
executa. Baixe `mish-<version>-linux-<arch>.tar.gz`, verifique-o com `sha256sum -c`, extraia-o e
coloque o `mish` no seu `PATH`. Ele executa varreduras, a TUI e o daemon por conta própria; consulte [CLI](/pt-br/cli/).

O binário não serve a interface web. Para isso, consulte [Sem contêineres](#sem-contêineres).

## Sem contêineres

A interface web na porta 9543 é o servidor de API em Bun mais o cliente web compilado; o servidor supervisiona o
daemon `mish`. As releases posteriores à 1.21.3 incluem os dois em `mish-web-<version>.tar.gz` (`server/`, `web/`
e `package.json`; um único arquivo para todas as arquiteturas). Extraia-o, instale o
[Bun](https://bun.sh) e inicie o servidor:

```bash
mkdir -p /opt/mish && tar -xzf mish-web-<version>.tar.gz -C /opt/mish --strip-components=1
MISH_DATA_DIR=/var/lib/mish \
MISH_ROOTS=/ \
MISH_CORE_BIN=/usr/local/bin/mish \
MISH_CORE_SOCKET=/tmp/mish.sock \
MISH_WEB_DIR=/opt/mish/web \
bun run /opt/mish/server/index.js
```

Sem `MISH_WEB_DIR`, o servidor responde à API, mas não serve nenhuma interface. O README traz uma unit do systemd
e uma lista de solução de problemas.

## A partir do código-fonte

```bash
# Rust core + CLI
cargo build --workspace --release

# TypeScript (Bun workspaces)
bun install
bun run --filter '*' build
```

Execute o daemon do núcleo e o servidor:

```bash
mish daemon --socket /tmp/mish.sock --data-dir ./data
MISH_ROOTS=/var/data \
MISH_DATA_DIR="$PWD/data" \
MISH_AUTH_TOKEN="$(openssl rand -hex 32)" \
MISH_CORE_SOCKET=/tmp/mish.sock \
MISH_WEB_DIR="$PWD/apps/web/dist" \
bun run --filter '@mish/server' start
```

`MISH_ROOTS` é obrigatório: sem ele, o daemon rejeita todas as varreduras. Se o servidor escutar em um endereço
fora do loopback, ele também exige `MISH_AUTH_TOKEN`. É o `MISH_WEB_DIR` que serve a interface web;
sem ele, apenas a API fica disponível.

## Permissões

O núcleo precisa de acesso amplo de **leitura** ao sistema de arquivos varrido. Prefira executá-lo como um
usuário sem privilégios com `CAP_DAC_READ_SEARCH` em vez de root. A integração com Docker também
precisa de acesso à API do Docker; use o proxy de socket somente GET.
