---
title: Instalación
description: Docker compose, Portainer y ejecución desde el código fuente.
---

## Docker compose (recomendado)

```bash
git clone https://github.com/Roobyx/mish
cd mish
docker compose up -d --build
```

| Servicio              | Puerto | Función                                                                       |
| --------------------- | ------ | ----------------------------------------------------------------------------- |
| `mish`            | `9543` | API + cliente web (incluye el núcleo en Rust)                                 |
| `mish-site`       | `3300` | Página principal + documentación (canónico 3000; cámbielo con `MISH_SITE_PORT`) |
| `docker-socket-proxy` | —      | Acceso de solo GET a la API de Docker (opcional, solo para las vistas de Docker) |

Los sistemas de archivos del host se montan mediante bind en solo lectura, la aplicación se ejecuta
como usuario sin privilegios con solo `CAP_DAC_READ_SEARCH` y nunca monta `docker.sock`
directamente. El puerto de la aplicación se publica en loopback de forma predeterminada. El
contenedor escucha en `0.0.0.0:9543` para que Docker pueda reenviar el puerto; si no se define
`MISH_AUTH_TOKEN`, se genera un token en `/data/auth-token`. Léalo con
`docker compose exec mish cat /data/auth-token`.

`docker-socket-proxy` y `mish-site` son opcionales. El proxy solo alimenta las vistas de Docker;
para quitarlo, elimine el servicio, defina `MISH_DOCKER=false` y quite `DOCKER_HOST` y `depends_on`
de `mish`. Con Podman o Docker sin root no existe `/var/run/docker.sock`, así que las vistas de
Docker no están disponibles de todos modos. `mish-site` solo sirve esta documentación.

Para acceder desde la LAN, defina `MISH_PUBLISH_ADDR=0.0.0.0`, `MISH_BIND=0.0.0.0:9543`, un
`MISH_AUTH_TOKEN` robusto y `MISH_ALLOWED_HOSTS`; consulte [Seguridad](/es/security/).

## Portainer

Use `deploy/compose/portainer-stack.yml`: **Stacks → Add stack → pegar/subir → definir variables de
entorno → Deploy**. Consulte `deploy/compose/.env.example` para `MISH_PORT`,
`MISH_SITE_PORT`, `HOST_MOUNT`, `MISH_ROOTS`, `MISH_AUTH_TOKEN`,
`MISH_ALLOWED_HOSTS` y `DOCKER_HOST`.

## Binario de la CLI

Cada [versión en GitHub](https://github.com/Roobyx/mish/releases/latest) incluye binarios estáticos
para Linux (musl) para `amd64` y `arm64` con sumas de comprobación `.sha256`: la misma compilación
que ejecuta la imagen de Docker. Descargue `mish-<version>-linux-<arch>.tar.gz`, verifíquelo con
`sha256sum -c`, extráigalo y coloque `mish` en su `PATH`. Ejecuta escaneos, la TUI y el daemon por
sí solo; consulte [CLI](/es/cli/).

El binario no sirve la interfaz web. Para eso, consulte [Sin contenedores](#sin-contenedores).

## Sin contenedores

La interfaz web del puerto 9543 es el servidor de API en Bun más el cliente web compilado; el
servidor supervisa el daemon `mish`. Las versiones posteriores a 1.21.3 incluyen ambos como
`mish-web-<version>.tar.gz` (`server/`, `web/` y `package.json`; un solo archivo comprimido para
todas las arquitecturas). Extráigalo, instale [Bun](https://bun.sh) e inicie el servidor:

```bash
mkdir -p /opt/mish && tar -xzf mish-web-<version>.tar.gz -C /opt/mish --strip-components=1
MISH_DATA_DIR=/var/lib/mish \
MISH_ROOTS=/ \
MISH_CORE_BIN=/usr/local/bin/mish \
MISH_CORE_SOCKET=/tmp/mish.sock \
MISH_WEB_DIR=/opt/mish/web \
bun run /opt/mish/server/index.js
```

Sin `MISH_WEB_DIR`, el servidor responde la API pero no sirve ninguna interfaz. El README incluye
una unidad de systemd y una lista de solución de problemas.

## Desde el código fuente

```bash
# Rust core + CLI
cargo build --workspace --release

# TypeScript (Bun workspaces)
bun install
bun run --filter '*' build
```

Ejecute el daemon del núcleo y el servidor:

```bash
mish daemon --socket /tmp/mish.sock --data-dir ./data
MISH_ROOTS=/var/data \
MISH_DATA_DIR="$PWD/data" \
MISH_AUTH_TOKEN="$(openssl rand -hex 32)" \
MISH_CORE_SOCKET=/tmp/mish.sock \
MISH_WEB_DIR="$PWD/apps/web/dist" \
bun run --filter '@mish/server' start
```

`MISH_ROOTS` es obligatorio: sin él, el daemon rechaza todos los escaneos. Si el servidor escucha
en una dirección que no es de loopback, también requiere `MISH_AUTH_TOKEN`. `MISH_WEB_DIR` es lo
que sirve la interfaz web; sin él, solo está disponible la API.

## Permisos

El núcleo necesita acceso amplio de **lectura** al sistema de archivos escaneado. Es preferible
ejecutarlo como usuario sin privilegios con `CAP_DAC_READ_SEARCH` en lugar de root. La integración
con Docker necesita además acceso a la API de Docker; use el proxy de socket de solo GET.
