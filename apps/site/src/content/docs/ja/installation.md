---
title: インストール
description: Docker compose、Portainer、ソースからの実行。
---

## Docker compose（推奨）

```bash
git clone https://github.com/Roobyx/mish
cd mish
docker compose up -d --build
```

| サービス              | ポート | 用途                                                                    |
| --------------------- | ------ | ----------------------------------------------------------------------- |
| `mish`                | `9543` | API + Web クライアント（Rust コアを同梱）                               |
| `mish-site`           | `3300` | ランディングページ + ドキュメント（標準は 3000。`MISH_SITE_PORT` で変更） |
| `docker-socket-proxy` | —      | GET 専用の Docker API アクセス（任意。Docker ビューでのみ使用）         |

ホストのファイルシステムは読み取り専用でバインドマウントされ、アプリは `CAP_DAC_READ_SEARCH` だけを持つ特権のないユーザーで実行され、`docker.sock` を直接マウントすることはありません。アプリのポートはデフォルトでループバックに公開されます。Docker がポートを転送できるようにコンテナーは `0.0.0.0:9543` にバインドします。`MISH_AUTH_TOKEN` が設定されていなければ、トークンが `/data/auth-token` に生成されます。`docker compose exec mish cat /data/auth-token` で読み取れます。

`docker-socket-proxy` と `mish-site` は任意です。プロキシは Docker ビューにデータを渡すだけです。外す場合はサービスを削除し、`MISH_DOCKER=false` を設定して、`mish` から `DOCKER_HOST` と `depends_on` を削除します。rootless の Podman や Docker には `/var/run/docker.sock` がないため、いずれにしても Docker ビューは利用できません。`mish-site` はこのドキュメントを配信するだけです。

LAN からアクセスする場合は、`MISH_PUBLISH_ADDR=0.0.0.0`、`MISH_BIND=0.0.0.0:9543`、強力な `MISH_AUTH_TOKEN`、`MISH_ALLOWED_HOSTS` を設定します。詳しくは [セキュリティ](/ja/security/) を参照してください。

## Portainer

`deploy/compose/portainer-stack.yml` を使います。**Stacks → Add stack → 貼り付け／アップロード → 環境変数を設定 → Deploy** の順に操作します。`MISH_PORT`、`MISH_SITE_PORT`、`HOST_MOUNT`、`MISH_ROOTS`、`MISH_AUTH_TOKEN`、`MISH_ALLOWED_HOSTS`、`DOCKER_HOST` については `deploy/compose/.env.example` を参照してください。

## CLI バイナリ

各 [GitHub リリース](https://github.com/Roobyx/mish/releases/latest) には、`amd64` と `arm64` 向けの静的リンクされた Linux バイナリ（musl）が `.sha256` チェックサム付きで添付されています。Docker イメージが実行するものと同じビルドです。`mish-<version>-linux-<arch>.tar.gz` をダウンロードし、`sha256sum -c` で検証してから展開し、`mish` を `PATH` に置きます。これ単体でスキャン、TUI、デーモンを実行できます。詳しくは [CLI](/ja/cli/) を参照してください。

このバイナリは Web UI を配信しません。Web UI については [コンテナーなしで実行](#コンテナーなしで実行) を参照してください。

## コンテナーなしで実行

ポート 9543 の Web UI は、Bun の API サーバーとビルド済みの Web クライアントで構成され、サーバーが `mish` デーモンを監視します。1.21.3 より後のリリースには、この2つが `mish-web-<version>.tar.gz`（`server/`、`web/`、`package.json`。全アーキテクチャ共通の1つのアーカイブ）として添付されています。展開して [Bun](https://bun.sh) をインストールし、サーバーを起動します。

```bash
mkdir -p /opt/mish && tar -xzf mish-web-<version>.tar.gz -C /opt/mish --strip-components=1
MISH_DATA_DIR=/var/lib/mish \
MISH_ROOTS=/ \
MISH_CORE_BIN=/usr/local/bin/mish \
MISH_CORE_SOCKET=/tmp/mish.sock \
MISH_WEB_DIR=/opt/mish/web \
bun run /opt/mish/server/index.js
```

`MISH_WEB_DIR` がないと、サーバーは API には応答しますが UI は配信しません。README には systemd ユニットとトラブルシューティングの一覧があります。

## ソースから

```bash
# Rust core + CLI
cargo build --workspace --release

# TypeScript (Bun workspaces)
bun install
bun run --filter '*' build
```

コアデーモンとサーバーを起動します。

```bash
mish daemon --socket /tmp/mish.sock --data-dir ./data
MISH_ROOTS=/var/data \
MISH_DATA_DIR="$PWD/data" \
MISH_AUTH_TOKEN="$(openssl rand -hex 32)" \
MISH_CORE_SOCKET=/tmp/mish.sock \
MISH_WEB_DIR="$PWD/apps/web/dist" \
bun run --filter '@mish/server' start
```

`MISH_ROOTS` は必須です。これがないと、デーモンはすべてのスキャンを拒否します。サーバーがループバック以外のアドレスにバインドする場合は、`MISH_AUTH_TOKEN` も必要です。Web UI を配信するのは `MISH_WEB_DIR` で、これがなければ API だけが利用できます。

## 権限

コアには、スキャン対象のファイルシステムに対する広い **読み取り** アクセスが必要です。root ではなく、`CAP_DAC_READ_SEARCH` を持つ特権のないユーザーで実行することをおすすめします。Docker 連携にはさらに Docker API へのアクセスが必要です。GET 専用のソケットプロキシを使ってください。
