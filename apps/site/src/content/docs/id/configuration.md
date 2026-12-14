---
title: Konfigurasi
description: Setiap variabel lingkungan, port, mount, dan opsi pemindaian, beserta nilai bawaan dan fungsinya.
---

## Variabel lingkungan

| Variabel              | Bawaan                                   | Fungsi                                                                                     |
| --------------------- | ---------------------------------------- | ------------------------------------------------------------------------------------------ |
| `MISH_DATA_DIR`       | `./data`                                 | Katalog, snapshot, dan jurnal                                                              |
| `MISH_BIND`           | `127.0.0.1:9543`                         | Alamat bind server; non-loopback mewajibkan token                                          |
| `MISH_AUTH_TOKEN`     | —                                        | Bearer token yang diwajibkan API (wajib untuk bind non-loopback)                           |
| `MISH_ALLOWED_HOSTS`  | `localhost,127.0.0.1,[::1]`              | Header `Host` yang diterima (pelindung DNS rebinding)                                      |
| `MISH_TRUST_PROXY`    | `false`                                  | Percayai `X-Forwarded-Host`/`X-Forwarded-For` dari reverse proxy                           |
| `MISH_MAX_SSE`        | `32`                                     | Jumlah maksimum aliran progres SSE bersamaan                                               |
| `MISH_MAX_BODY_BYTES` | `1048576`                                | Ukuran maksimum body permintaan JSON                                                       |
| `MISH_DOCS_URL`       | Halaman kesalahan di GitHub              | URL dasar atau halaman dokumentasi untuk tautan `docs` pada kesalahan (`/errors/#<code>`)  |
| `MISH_CORE_SOCKET`    | `/tmp/mish.sock`                         | Soket Unix untuk daemon core                                                               |
| `MISH_CORE_BIN`       | —                                        | Jalur ke biner `mish` yang diawasi server                                                  |
| `MISH_ROOTS`          | —                                        | Allowlist kanonis root yang boleh dipindai (dipisahkan koma); kosong berarti menolak pemindaian |
| `MISH_DOCKER`         | `false`                                  | Aktifkan integrasi Docker (juga mengendalikan kolektor core)                               |
| `MISH_WEB_DIR`        | —                                        | Direktori aset SPA hasil build yang akan disajikan                                         |
| `MISH_DOCKER_SOCKET`  | `$DOCKER_HOST` atau `/var/run/docker.sock` | Endpoint Docker (`unix://`, `tcp://`)                                                      |
| `DOCKER_HOST`         | —                                        | Endpoint Docker yang dipakai jika `MISH_DOCKER_SOCKET` tidak diatur                        |

Compose juga membaca `MISH_PUBLISH_ADDR` (bawaan `127.0.0.1`), `MISH_PORT`, dan
`MISH_SITE_PORT`.

## Autentikasi

Atur `MISH_AUTH_TOKEN` dan kirim `Authorization: Bearer <token>` di setiap permintaan API kecuali
`/api/v1/health`. Klien web meminta token sekali per tab dan menyimpannya di `sessionStorage`;
token tidak pernah dimasukkan ke URL. Jika bind non-loopback tidak memiliki token, server membuatnya
dan menulisnya ke `<dataDir>/auth-token` (mode `0600`). Reverse proxy dapat menyediakan
autentikasinya sendiri sebagai gantinya.

## Opsi pemindaian

`incremental`, `oneFileSystem` (bawaan true), `followSymlinks`, `exclusions` (glob gitignore),
`ignoreFiles`, `threads`, `allocated` (bawaan true).

Batas diberlakukan di server dan core: paling banyak 32 root, 128 pengecualian, 4 pemindaian
bersamaan, 10k hasil kueri, kedalaman 32, dan batas ekspor 100k.

## Snapshot dan GC

Setiap pemindaian menghasilkan snapshot yang tidak dapat diubah. `snapshots gc --keep N` (atau
`POST /api/v1/gc`) menghapus snapshot yang sudah selesai di luar N yang terbaru. Pencadangan data =
salin `blocks/` (jika ada), `snapshots/`, dan `catalog.db`.
