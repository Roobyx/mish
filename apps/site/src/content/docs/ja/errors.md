---
title: エラー
description: mish のすべてのエラーコードと、その意味、対処方法。
---

API の失敗はすべて同じ JSON エンベロープを返します。

```json
{
  "error": "forbidden_host",
  "message": "The Host header \"mish.lan\" is not in the allowed list. Add mish.lan to MISH_ALLOWED_HOSTS, or use * behind a proxy that rewrites Host.",
  "docs": "https://mish.example/errors/#forbidden_host"
}
```

- `error` は安定した機械向けのコードです。分岐にはメッセージではなくこちらを使ってください。
- `message` は何が起きたかを説明し、たいていは問題のある値を示します。
- `docs` は、そのコードに対応する以下のセクションへのリンクです。

`docs` のリンクは `MISH_DOCS_URL` から作られます。デフォルトは GitHub 上のこのページです。リンクがレンダリングされたページを開くように、ご自身のドキュメントサイト（例：`https://mish.example`）を設定してください。ページの URL を直接指定することもできます。

## アクセスと認証

### unauthorized

**401。** ベアラートークンがないか、トークンがサーバーのトークン（`MISH_AUTH_TOKEN` または生成された `<dataDir>/auth-token`）と一致しません。

`/api/v1/health` を除くすべてのエンドポイントで `Authorization: Bearer <token>` を送ってください。`MISH_AUTH_TOKEN` を設定していない場合、mish は `<dataDir>/auth-token` にトークンを生成しています。`docker compose exec mish cat /data/auth-token` で読み取れます。

### forbidden_host

**403。** 要求の `Host` ヘッダーが許可リストにありません。これは DNS リバインディング対策で、スキャンするパスではなく、mish を開いた URL に関するエラーです。

許可リストには常に `localhost`、`127.0.0.1`、`[::1]` が含まれ、さらに `MISH_ALLOWED_HOSTS` のすべてのエントリと、`MISH_BIND` が具体的な IP の場合はそのバインドアドレスが加わります。`0.0.0.0:9543` のようなワイルドカードのバインドでは何も追加されないため、LAN のクライアントが使う名前や IP を列挙するまで、それらのクライアントは拒否されます。

ブラウザーのホスト名または IP を、スキームやポートを付けずに `MISH_ALLOWED_HOSTS` に追加します。

```bash
MISH_ALLOWED_HOSTS=192.168.1.50,mish.lan
```

リバースプロキシやアプリストアのルーターが `Host` を書き換える場合は `MISH_ALLOWED_HOSTS=*` を使います。その場合もベアラートークンと Origin のチェックは適用されます。エラーメッセージには拒否されたホストが示されます。

### cross_site_request

**403。** 要求の `Sec-Fetch-Site` が `same-origin`/`none` 以外でした。安全でない要求は、同一オリジンの mish UI からしか受け付けません。別サイトの JavaScript から API を呼び出すのではなく、UI を直接開いてください。

### invalid_origin

**403。** `Origin` ヘッダーが解析可能な URL ではありません。多くの場合、ヘッダーを書き換えたり削除したりするプロキシが原因です。プロキシの設定を確認するか、そのプロキシが転送ヘッダーを設定するものとして信頼できる場合に限り `MISH_TRUST_PROXY=true` を設定してください。

### cross_origin_request

**403。** `Origin` のホストが要求の `Host` と一致しません。API を配信しているのと同じホスト名で UI を開いてください。`Host` を書き換えるプロキシの背後では、公開ホスト名を `MISH_ALLOWED_HOSTS` に追加し、`MISH_TRUST_PROXY=true` を設定します。

### unsupported_media_type

**415。** `POST`/`PUT`/`PATCH`/`DELETE` 要求で `Content-Type: application/json` が使われていません。本文が空でも、JSON のコンテンツタイプを送ってください。

### rate_limited

**429。** 1つのトークン、転送元のクライアント、またはローカルのバケットから、1分あたり600件を超える要求がありました。しばらく待ってから再試行してください。プロキシの背後では、バケットが共有ではなくクライアントごとになるよう `MISH_TRUST_PROXY=true` を設定します。カウンターはメモリ上にあり、再起動でリセットされます。

### payload_too_large

**413。** 要求本文が `MISH_MAX_BODY_BYTES`（デフォルトは 1 MiB）を超えました。上限を上げるのは、本当に大きな本文を送る場合だけにしてください。スキャンはファイルの内容ではなくパスで開始します。

## 要求の検証

### not_found

**404。** パスに一致するルートがないか、スキャン／スナップショットの ID が存在しません。`GET /api/v1/scans` でスキャンを一覧表示し、現在の ID を使ってください。

### docker_disabled

**404。** Docker 連携が無効です。`MISH_DOCKER=true` を設定し、コンテナーから `DOCKER_HOST` の GET 専用ソケットプロキシに到達できることを確認してください。

### invalid_json

**400。** 要求本文が有効な JSON ではありません。末尾のカンマ、引用符のないキー、フォームデータとして送られた本文がないか確認してください。

### invalid_roots

**400。** `roots` は、空でない1〜32個の文字列の配列で、それぞれ4096文字以内である必要があります。スキャンするコンテナー内のパスを送ってください（例：`{ "roots": ["/host"] }`）。

### invalid_cron

**400。** `cron` は5フィールドの式（分 時 日 月 曜日）である必要があります。たとえば `0 3 * * *` は毎日 03:00 に実行されます。

### invalid_enabled

**400。** `enabled` は真偽値である必要があり、文字列の `"true"` は使えません。

### invalid_export_format

**400。** エクスポートの `format` クエリパラメーターは `csv` または `json` である必要があります。

### invalid_keep

**400。** `keep` は数値である必要があります。GC で残す、新しいスナップショットの数です。

### invalid_docker_overlay_request

**400。** `/api/v1/docker/overlay-contents` には `scan` と `container` の両方のクエリパラメーターが必要です。

## コアとスキャン

### invalid_params

**400。** コアが要求パラメーターを拒否しました。メッセージには具体的な問題が示されます。
- `scan roots are not configured; set MISH_ROOTS` — 使用可能なルートがマウントされていません。[設定](/ja/configuration/) を参照してください。
- `root '…' is outside the configured MISH_ROOTS` — パスが許可されたルートの下にありません。
- `invalid root '…'` — パスが存在しないか、コンテナー内で解決できません。
- `too many concurrent scans` — 実行中のスキャンが終わるまで待ってください（上限は4件）。
- `too many exclusions` または `exclusion is longer than …` — パターンを減らすか短くしてください。
- `docker integration is disabled` — `MISH_DOCKER=true` を設定してください。

### conflict

**409。** コアがビジー状態か、操作が実行中のスキャンと競合しています。スキャンが終わってから再試行してください。

### unsupported_format

**422。** このビルドが対応していないインデックス形式でスナップショットが書き込まれています。多くはダウングレードの後に起こります。パスを再スキャンするか、古いスナップショットを削除してください。

### method_not_found

**502。** サーバーが呼び出したメソッドをコアが実装していません。つまり、サーバーとコアのバイナリのバージョンが異なります。バージョンをそろえてデプロイしてください。コンテナーイメージには両方が同梱されています。

### parse_error

**502。** コアが返した応答をサーバーが解析できませんでした。コアのログでクラッシュや出力の混在がないか確認してください。サーバーとコアのバージョンの不一致でも起こることがあります。

### invalid_request

**502。** サーバーがコアに不正な JSON-RPC 要求を送りました。これはバグかバージョンの不一致です。`GET /api/v1/version` で得られるサーバーとコアのバージョンと、ログを集めてください。

### core_unavailable

**502。** サーバーが Unix ソケット経由でコアデーモンに到達できませんでした。`MISH_CORE_BIN` が `mish` バイナリを指していること、`MISH_CORE_SOCKET` がデーモンのバインドするソケットと一致していること、データフォルダーが書き込み可能であることを確認してください。クラッシュしたデーモンは自動的に再起動されます。コンテナーのログで `core exited; restarting` を探してください。

### too_many_streams

**503。** `MISH_MAX_SSE`（デフォルトは 32）を超える数の進捗ストリームが開いています。ほかのスキャンのタブを閉じるか、`MISH_MAX_SSE` を引き上げてください。

### scheduler_unavailable

**503。** サーバーがスケジューラーなしで起動しました。サーバーを再起動してください。解決しない場合は、`GET /api/v1/version` で得られるサーバーとコアのバージョンを添えて報告してください。

### internal_error

**500。** 予期しないサーバーエラーです。応答では意図的に詳細を省いています。サーバーログの `"level":"error"` で始まる行を読み、`GET /api/v1/version` で得られるバージョンを添えて報告してください。

## CLI の失敗

### cli

`mish` は stderr に `error: <message>` と `docs:` のリンクを出力します。`--json` を付けた場合は `{ "ok": false, "error": …, "docs": … }` を出力します。メッセージには失敗したステップが示されます。よくある原因は次のとおりです。
- **スナップショットが見つからない** — ID が存在しないか、完了したスナップショットがまだありません。`mish snapshots list` を実行するか、`--snapshot <id>` を指定してください。
- **データフォルダーを読み書きできない** — `MISH_DATA_DIR`（デフォルトは `./data`）とその権限を確認してください。
- **無効なルートまたは除外** — パスが存在し、`MISH_ROOTS` の下にある必要があります。glob は解析可能である必要があります。
- **コアが実行されていない** — デーモンを呼び出すコマンドでは、`mish daemon` が `MISH_CORE_SOCKET` で待ち受けている必要があります。

リンクのベースは、サーバーと同じ変数である `MISH_DOCS_URL` から取得されます。

## 起動と設定

これらは API エラーとして返されるのではなく、コンテナーのログまたはプロセスの stderr に出力されます。

### `could not persist API token to …`

データフォルダーに書き込めません。書き込み可能なボリュームを `MISH_DATA_DIR`（compose ファイルでは `/data`）にマウントするか、`MISH_AUTH_TOKEN` を自分で設定してください。

### `core spawn failed: …` or `core exited; restarting`

サーバーがコアのバイナリを起動できません。`MISH_CORE_BIN` が存在して実行可能であること、ソケットのフォルダーが存在すること、プロセスに十分なメモリがあることを確認してください。サーバーは間隔を空けて再試行しますが、デーモンが動くまで API は `core_unavailable` を返し続けます。

### `no usable MISH_ROOTS; all scan requests will be rejected`

設定されたルートがコンテナー内に1つも存在しません。`MISH_ROOTS` を `/host` などのマウント済みのパスに設定し、ホストのファイルシステムがそのパスに読み取り専用でマウントされていることを確認してください。

### `MISH_DATA_DIR is empty`

コアはデータフォルダーなしでは起動しません。`MISH_DATA_DIR` を設定してください（compose では `/data` を設定しています）。

### Address already in use

別のプロセスがポートを使用しています。`MISH_PORT`（ホスト側）または `MISH_BIND`（コンテナー側）を変更するか、もう一方のプロセスを停止してください。

## 関連項目

- [設定](/ja/configuration/)：すべての `MISH_*` 変数。
- [セキュリティ](/ja/security/)：トークン、Host、プロキシのモデル。
- [トラブルシューティング](/ja/troubleshooting/)：症状から探す対処法。
