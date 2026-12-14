---
title: 設定
description: すべての環境変数、ポート、マウント、スキャンオプションと、そのデフォルト値と用途。
---

## 環境変数

| 変数                  | デフォルト                               | 用途                                                                                  |
| --------------------- | ---------------------------------------- | ------------------------------------------------------------------------------------- |
| `MISH_DATA_DIR`       | `./data`                                 | カタログ、スナップショット、ジャーナル                                                |
| `MISH_BIND`           | `127.0.0.1:9543`                         | サーバーのバインドアドレス。ループバック以外ではトークンが必要                        |
| `MISH_AUTH_TOKEN`     | —                                        | API が要求するベアラートークン（ループバック以外へのバインドでは必須）                |
| `MISH_ALLOWED_HOSTS`  | `localhost,127.0.0.1,[::1]`              | 受け付ける `Host` ヘッダー（DNS リバインディング対策）                                |
| `MISH_TRUST_PROXY`    | `false`                                  | リバースプロキシからの `X-Forwarded-Host`/`X-Forwarded-For` を信頼する                |
| `MISH_MAX_SSE`        | `32`                                     | 同時に開ける SSE 進捗ストリームの最大数                                               |
| `MISH_MAX_BODY_BYTES` | `1048576`                                | JSON 要求本文の最大サイズ                                                             |
| `MISH_DOCS_URL`       | GitHub のエラーページ                    | エラー内の `docs` リンク（`/errors/#<code>`）に使うドキュメントのベース URL またはページ URL |
| `MISH_CORE_SOCKET`    | `/tmp/mish.sock`                         | コアデーモンの Unix ソケット                                                          |
| `MISH_CORE_BIN`       | —                                        | サーバーが監視する `mish` バイナリのパス                                              |
| `MISH_ROOTS`          | —                                        | スキャン可能なルートの正規化された許可リスト（カンマ区切り）。空ならスキャンを拒否    |
| `MISH_DOCKER`         | `false`                                  | Docker 連携を有効にする（コアのコレクターも制御）                                     |
| `MISH_WEB_DIR`        | —                                        | 配信するビルド済み SPA アセットのフォルダー                                           |
| `MISH_DOCKER_SOCKET`  | `$DOCKER_HOST` または `/var/run/docker.sock` | Docker のエンドポイント（`unix://`、`tcp://`）                                        |
| `DOCKER_HOST`         | —                                        | `MISH_DOCKER_SOCKET` が未設定のときに使う Docker のエンドポイント                     |

compose は `MISH_PUBLISH_ADDR`（デフォルトは `127.0.0.1`）、`MISH_PORT`、`MISH_SITE_PORT` も読み取ります。

## 認証

`MISH_AUTH_TOKEN` を設定し、`/api/v1/health` を除くすべての API 要求で `Authorization: Bearer <token>` を送ります。Web クライアントはタブごとに一度だけトークンを尋ね、`sessionStorage` に保持します。トークンが URL に含まれることはありません。ループバック以外へのバインドでトークンがない場合、サーバーはトークンを生成して `<dataDir>/auth-token`（モード `0600`）に書き込みます。代わりにリバースプロキシ側で独自の認証を行うこともできます。

## スキャンオプション

`incremental`、`oneFileSystem`（デフォルトは true）、`followSymlinks`、`exclusions`（gitignore 形式の glob）、`ignoreFiles`、`threads`、`allocated`（デフォルトは true）。

サーバーとコアでは次の上限が適用されます。ルートは最大32個、除外は128個、同時スキャンは4件、クエリ結果は1万件、深さは32階層、エクスポートは10万件までです。

## スナップショットと GC

スキャンごとに不変のスナップショットが1つ作られます。`snapshots gc --keep N`（または `POST /api/v1/gc`）は、新しい順に N 個を超える完了済みスナップショットを削除します。データのバックアップは、`blocks/`（ある場合）、`snapshots/`、`catalog.db` をコピーするだけです。
