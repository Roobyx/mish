---
title: はじめに
description: 数分でファイルシステムをスキャンし、ブラウザーで探索します。
---

mish が答える問いはひとつ、しかもすばやく答えます。**ディスク容量はどこへ消えたのか？** mish はファイルシステムをスキャンして不変のスナップショットにインデックス化し、インタラクティブな Web クライアントと JSON ファーストの CLI を提供します。

## 1. 起動する

```bash
docker compose up -d --build
```

- Web クライアント + API：<http://localhost:9543>
- ランディングページ + ドキュメント：<http://localhost:3300>

compose ファイルはデフォルトでループバックにだけ公開し、GET 専用の `docker-socket-proxy` をマウントし、アプリを特権のないユーザーで実行します。Docker がポートを転送できるようにコンテナーは `0.0.0.0:9543` にバインドするため、初回アクセス時には生成された API トークンを求められます。

```bash
docker compose exec mish cat /data/auth-token
```

自分で決めたトークンを使うには `MISH_AUTH_TOKEN` を設定します。LAN からアクセスする場合は `MISH_ALLOWED_HOSTS` も設定してください。詳しくは [セキュリティ](/ja/security/) を参照してください。

## 2. 何かをスキャンする

Web クライアントを開いて **スキャン** を押すか、API を使います。ルートは `MISH_ROOTS`（デフォルトは `/host`）の内側にある必要があります。

```bash
curl -s -X POST http://localhost:9543/api/v1/scans \
  -H 'content-type: application/json' \
  -d '{"roots":["/host/etc"]}'
```

`MISH_AUTH_TOKEN` を設定している場合は `-H "Authorization: Bearer $MISH_AUTH_TOKEN"` を追加します。

## 3. 探索する

- **ツリーマップ** — 面積がサイズです。矩形をクリックするとドリルダウンします。
- **サンバースト / アイシクル / バブル** — 同じ階層を別の形で読むビューです。
- **棒グラフ / ヒストグラム / 拡張子 / 経過期間 / 所有者** — ランキングと集計のビューです。
- **Docker** — コンテナーごとのサイズ、マウント、ライブの統計です。
- **重複 / 差分** — クリーンアップの候補と、2つのスナップショット間の増加です。

## 次のステップ

- [インストール](/ja/installation/) — compose、Portainer、バイナリ。
- [Web UI ガイド](/ja/web-ui/) — すべてのビューとカラーモード。
- [CLI リファレンス](/ja/cli/) — コマンドの全体像。
