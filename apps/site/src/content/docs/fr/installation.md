---
title: Installation
description: Docker compose, Portainer et exécution depuis les sources.
---

## Docker compose (recommandé)

```bash
git clone https://github.com/Roobyx/mish
cd mish
docker compose up -d --build
```

| Service               | Port   | Rôle                                                                              |
| --------------------- | ------ | --------------------------------------------------------------------------------- |
| `mish`                | `9543` | API + client web (inclut le moteur Rust)                                          |
| `mish-site`           | `3300` | Page d’accueil + documentation (port canonique 3000 ; modifiable avec `MISH_SITE_PORT`) |
| `docker-socket-proxy` | —      | Accès à l’API Docker limité à GET (facultatif, pour les vues Docker uniquement)  |

Les systèmes de fichiers de l’hôte sont montés en bind en lecture seule, l’application s’exécute
sous un utilisateur non privilégié avec seulement `CAP_DAC_READ_SEARCH`, et elle ne monte jamais
`docker.sock` directement. Par défaut, le port de l’application est publié sur l’interface de
bouclage. Le conteneur écoute sur `0.0.0.0:9543` pour que Docker puisse rediriger le port ; si
`MISH_AUTH_TOKEN` n’est pas défini, un jeton est généré dans `/data/auth-token`. Lisez-le avec
`docker compose exec mish cat /data/auth-token`.

`docker-socket-proxy` et `mish-site` sont facultatifs. Le proxy n’alimente que les vues Docker ;
pour vous en passer, supprimez le service, définissez `MISH_DOCKER=false` et retirez `DOCKER_HOST`
et `depends_on` du service `mish`. Avec Podman ou Docker rootless, il n’y a pas de
`/var/run/docker.sock`, donc les vues Docker sont de toute façon indisponibles. `mish-site` ne sert
que cette documentation.

Pour un accès depuis le réseau local, définissez `MISH_PUBLISH_ADDR=0.0.0.0`,
`MISH_BIND=0.0.0.0:9543`, un `MISH_AUTH_TOKEN` robuste et `MISH_ALLOWED_HOSTS` ; voir
[Sécurité](/fr/security/).

## Portainer

Utilisez `deploy/compose/portainer-stack.yml` : **Stacks → Add stack → coller/téléverser →
définir les variables d’environnement → Deploy**. Consultez `deploy/compose/.env.example` pour
`MISH_PORT`, `MISH_SITE_PORT`, `HOST_MOUNT`, `MISH_ROOTS`, `MISH_AUTH_TOKEN`,
`MISH_ALLOWED_HOSTS` et `DOCKER_HOST`.

## Binaire CLI

Chaque [version publiée sur GitHub](https://github.com/Roobyx/mish/releases/latest) joint des
binaires Linux statiques (musl) pour `amd64` et `arm64`, avec des sommes de contrôle `.sha256` :
la même compilation que celle qu’exécute l’image Docker. Téléchargez
`mish-<version>-linux-<arch>.tar.gz`, vérifiez-le avec `sha256sum -c`, extrayez-le et placez
`mish` dans votre `PATH`. Il lance les analyses, la TUI et le démon de manière autonome ; voir
[CLI](/fr/cli/).

Le binaire ne sert pas l’interface web. Pour cela, voir [Sans conteneurs](#sans-conteneurs).

## Sans conteneurs

L’interface web sur le port 9543 correspond au serveur d’API Bun plus le client web compilé ; le
serveur supervise le démon `mish`. Les versions postérieures à 1.21.3 joignent les deux sous la
forme `mish-web-<version>.tar.gz` (`server/`, `web/` et `package.json` ; une seule archive pour
toutes les architectures). Extrayez-la, installez [Bun](https://bun.sh) et démarrez le serveur :

```bash
mkdir -p /opt/mish && tar -xzf mish-web-<version>.tar.gz -C /opt/mish --strip-components=1
MISH_DATA_DIR=/var/lib/mish \
MISH_ROOTS=/ \
MISH_CORE_BIN=/usr/local/bin/mish \
MISH_CORE_SOCKET=/tmp/mish.sock \
MISH_WEB_DIR=/opt/mish/web \
bun run /opt/mish/server/index.js
```

Sans `MISH_WEB_DIR`, le serveur répond à l’API mais ne sert aucune interface. Le README fournit une
unité systemd et une liste de dépannage.

## Depuis les sources

```bash
# Rust core + CLI
cargo build --workspace --release

# TypeScript (Bun workspaces)
bun install
bun run --filter '*' build
```

Lancez le démon du moteur et le serveur :

```bash
mish daemon --socket /tmp/mish.sock --data-dir ./data
MISH_ROOTS=/var/data \
MISH_DATA_DIR="$PWD/data" \
MISH_AUTH_TOKEN="$(openssl rand -hex 32)" \
MISH_CORE_SOCKET=/tmp/mish.sock \
MISH_WEB_DIR="$PWD/apps/web/dist" \
bun run --filter '@mish/server' start
```

`MISH_ROOTS` est obligatoire : sans lui, le démon refuse toute analyse. Si le serveur écoute sur
une adresse hors bouclage, il exige aussi `MISH_AUTH_TOKEN`. C’est `MISH_WEB_DIR` qui sert
l’interface web ; sans lui, seule l’API est disponible.

## Permissions

Le moteur a besoin d’un large accès en **lecture** au système de fichiers analysé. Préférez
l’exécuter sous un utilisateur non privilégié doté de `CAP_DAC_READ_SEARCH` plutôt qu’en root.
L’intégration Docker nécessite en outre un accès à l’API Docker ; utilisez le proxy de socket
limité à GET.
