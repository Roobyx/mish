---
title: Docker 連携
description: 読み取り専用で取得するコンテナー、イメージ、ボリュームのサイズ、マウント、ライブの統計。
---

mish は Docker Engine API と **読み取り専用** でやり取りします。送るのは `GET` 要求だけで、変更を加えることはありません。

この連携は任意です。ソケットプロキシが必要なのは Docker ビューだけで、スキャンやほかのすべてのビューはプロキシなしで動きます。プロキシなしで実行するには、`docker-socket-proxy` サービスを削除し、`MISH_DOCKER=false` を設定して、`mish` から `DOCKER_HOST` と `depends_on` を削除します。

## 収集する情報

| ソース                                | データ                                                                 |
| ------------------------------------- | ---------------------------------------------------------------------- |
| `/containers/json?size=1`             | コンテナーの一覧、`SizeRw`、`SizeRootFs`、イメージ、状態、ラベル       |
| `/containers/{id}/json`               | マウント（種類、ソース、宛先、RW）                                     |
| `/containers/{id}/stats?stream=false` | CPU %、メモリの使用量／上限、ネットワーク RX/TX、ブロック I/O          |
| `/images/json`, `/volumes`            | イメージとボリュームのサイズ                                           |

## 最小権限

`docker.sock` をアプリにマウントしないでください。同梱の compose ファイルは GET 専用の [`tecnativa/docker-socket-proxy`](https://github.com/Tecnativa/docker-socket-proxy) を実行し、コアをそこに向けています。

```yaml
environment:
  DOCKER_HOST: tcp://docker-socket-proxy:2375
```

プロキシは `POST=0`（GET/HEAD のみ）と `EVENTS=0` を設定します。ソケットを `:ro` でマウントしても書き込みの防壁にはなりません。読み取り専用になるのはソケットの inode だけで、接続したクライアントは API 要求を送れてしまいます。制御を担うのはプロキシです。

Docker の収集を完全に無効にするには `MISH_DOCKER=false` を設定します。コアはエンドポイントに接続せず、Docker の API ルートは 404 を返します。

コレクターは `unix://`、`tcp://`、`http://` のエンドポイントを受け付けます。

## 障害時の挙動

ソケットがない、権限が拒否された、rootless の Docker/Podman である、といった場合 → Docker ビューは利用不可と表示され、それ以外はすべてそのまま動きます。Docker が必須になることはありません。
