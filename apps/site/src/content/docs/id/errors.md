---
title: Kesalahan
description: Setiap kode kesalahan mish, artinya, dan cara memperbaikinya.
---

Setiap kegagalan API mengembalikan amplop JSON yang sama:

```json
{
  "error": "forbidden_host",
  "message": "The Host header \"mish.lan\" is not in the allowed list. Add mish.lan to MISH_ALLOWED_HOSTS, or use * behind a proxy that rewrites Host.",
  "docs": "https://mish.example/errors/#forbidden_host"
}
```

- `error` adalah kode mesin yang stabil. Buat percabangan berdasarkan kode ini, bukan berdasarkan pesannya.
- `message` menjelaskan apa yang terjadi dan biasanya menyebut nilai yang bermasalah.
- `docs` menautkan ke bagian di bawah untuk kode tersebut.

Tautan `docs` berasal dari `MISH_DOCS_URL`. Bawaannya adalah halaman ini di GitHub; atur ke situs
dokumentasi Anda (misalnya `https://mish.example`) agar tautan membuka halaman yang sudah dirender.
URL halaman langsung juga diterima.

## Akses dan autentikasi

### unauthorized

**401.** Tidak ada bearer token, atau token tidak cocok dengan token server (`MISH_AUTH_TOKEN` atau
`<dataDir>/auth-token` yang dibuat otomatis).

Kirim `Authorization: Bearer <token>` di setiap endpoint kecuali `/api/v1/health`. Jika Anda tidak
mengatur `MISH_AUTH_TOKEN`, mish membuatnya di `<dataDir>/auth-token`; baca dengan
`docker compose exec mish cat /data/auth-token`.

### forbidden_host

**403.** Header `Host` pada permintaan tidak ada di allow-list. Ini adalah pelindung DNS rebinding,
dan berkaitan dengan URL yang Anda pakai untuk membuka mish, bukan dengan jalur yang Anda pindai.

Allow-list selalu berisi `localhost`, `127.0.0.1`, dan `[::1]`, ditambah setiap entri di
`MISH_ALLOWED_HOSTS`, ditambah alamat bind jika `MISH_BIND` berupa IP konkret. Bind wildcard seperti
`0.0.0.0:9543` tidak menambahkan apa pun, sehingga klien LAN ditolak sampai Anda mencantumkan nama
atau IP yang mereka pakai.

Tambahkan hostname atau IP browser ke `MISH_ALLOWED_HOSTS`, tanpa skema atau port:

```bash
MISH_ALLOWED_HOSTS=192.168.1.50,mish.lan
```

Gunakan `MISH_ALLOWED_HOSTS=*` jika reverse proxy atau router app-store menulis ulang `Host`;
pemeriksaan bearer token dan Origin tetap berlaku. Pesan kesalahan menyebut host yang ditolak.

### cross_site_request

**403.** Permintaan membawa `Sec-Fetch-Site` selain `same-origin`/`none`. Permintaan tidak aman
hanya diterima dari UI mish pada origin yang sama. Buka UI secara langsung alih-alih memanggil API
dari JavaScript situs lain.

### invalid_origin

**403.** Header `Origin` bukan URL yang dapat diurai. Biasanya ini disebabkan proxy yang menulis
ulang atau membuang header. Periksa konfigurasi proxy, atau atur `MISH_TRUST_PROXY=true` hanya jika
proxy tersebut dipercaya untuk mengatur header penerusan.

### cross_origin_request

**403.** Host pada `Origin` tidak cocok dengan `Host` permintaan. Buka UI pada hostname yang sama
dengan tempat API disajikan. Di balik proxy yang menulis ulang `Host`, tambahkan hostname publik ke
`MISH_ALLOWED_HOSTS` dan atur `MISH_TRUST_PROXY=true`.

### unsupported_media_type

**415.** Permintaan `POST`/`PUT`/`PATCH`/`DELETE` tidak memakai `Content-Type: application/json`.
Kirim tipe konten JSON, bahkan untuk body kosong.

### rate_limited

**429.** Lebih dari 600 permintaan per menit dari satu token, klien yang diteruskan, atau bucket
lokal. Tunggu lalu coba lagi. Di balik proxy, atur `MISH_TRUST_PROXY=true` agar bucket dihitung per
klien, bukan dipakai bersama. Penghitungnya disimpan di memori dan diatur ulang saat restart.

### payload_too_large

**413.** Body permintaan melebihi `MISH_MAX_BODY_BYTES` (bawaan 1 MiB). Naikkan batasnya hanya jika
Anda memang mengirim body yang lebih besar; pemindaian dimulai dengan jalur, bukan isi file.

## Validasi permintaan

### not_found

**404.** Tidak ada rute yang cocok dengan jalur, atau id pemindaian/snapshot tidak ada. Tampilkan
daftar pemindaian dengan `GET /api/v1/scans` dan gunakan id yang berlaku.

### docker_disabled

**404.** Integrasi Docker nonaktif. Atur `MISH_DOCKER=true` dan pastikan kontainer dapat menjangkau
proxy soket yang hanya mengizinkan GET di `DOCKER_HOST`.

### invalid_json

**400.** Body permintaan bukan JSON yang valid. Periksa koma di akhir, kunci tanpa tanda kutip, dan
body yang dikirim sebagai data formulir.

### invalid_roots

**400.** `roots` harus berupa array berisi 1 sampai 32 string yang tidak kosong, masing-masing paling
banyak 4096 karakter. Kirim jalur kontainer yang akan dipindai, misalnya `{ "roots": ["/host"] }`.

### invalid_cron

**400.** `cron` harus berupa ekspresi 5 kolom: menit jam tanggal bulan hari-dalam-minggu. Misalnya
`0 3 * * *` berjalan setiap hari pukul 03.00.

### invalid_enabled

**400.** `enabled` harus berupa boolean, bukan string `"true"`.

### invalid_export_format

**400.** Parameter kueri `format` untuk ekspor harus `csv` atau `json`.

### invalid_keep

**400.** `keep` harus berupa angka. Nilainya adalah jumlah snapshot terbaru yang dipertahankan saat GC.

### invalid_docker_overlay_request

**400.** `/api/v1/docker/overlay-contents` mewajibkan parameter kueri `scan` dan `container`
sekaligus.

## Core dan pemindaian

### invalid_params

**400.** Core menolak parameter permintaan. Pesannya menyebut masalah yang spesifik:
- `scan roots are not configured; set MISH_ROOTS` — tidak ada root yang dapat dipakai yang
  dipasang; lihat [konfigurasi](/id/configuration/).
- `root '…' is outside the configured MISH_ROOTS` — jalur tidak berada di bawah root yang diizinkan.
- `invalid root '…'` — jalur tidak ada atau tidak dapat diselesaikan di dalam kontainer.
- `too many concurrent scans` — tunggu sampai pemindaian yang sedang berjalan selesai (batasnya 4).
- `too many exclusions` atau `exclusion is longer than …` — kurangi atau persingkat polanya.
- `docker integration is disabled` — atur `MISH_DOCKER=true`.

### conflict

**409.** Core sedang sibuk atau operasi bertabrakan dengan pemindaian yang aktif. Coba lagi setelah
pemindaian selesai.

### unsupported_format

**422.** Snapshot ditulis dengan format indeks yang tidak didukung build ini, biasanya setelah
downgrade. Pindai ulang jalurnya atau hapus snapshot lama.

### method_not_found

**502.** Core tidak mengimplementasikan metode yang dipanggil server, artinya biner server dan core
berbeda versi. Deploy versi yang cocok; image kontainer menyertakan keduanya.

### parse_error

**502.** Core mengembalikan respons yang tidak dapat diurai server. Periksa log core untuk crash
atau keluaran yang bercampur; versi server/core yang tidak cocok juga dapat menyebabkannya.

### invalid_request

**502.** Server mengirim permintaan JSON-RPC yang salah bentuk ke core. Ini adalah bug atau
ketidakcocokan versi; kumpulkan versi server dan core dari `GET /api/v1/version` beserta lognya.

### core_unavailable

**502.** Server tidak dapat menjangkau daemon core melalui soket Unix. Periksa apakah `MISH_CORE_BIN`
mengarah ke biner `mish`, `MISH_CORE_SOCKET` sama dengan soket yang diikat daemon, dan direktori data
dapat ditulis. Daemon yang crash akan dimulai ulang secara otomatis; cari `core exited; restarting`
di log kontainer.

### too_many_streams

**503.** Lebih dari `MISH_MAX_SSE` (bawaan 32) aliran progres sedang terbuka. Tutup tab pemindaian
lain, atau naikkan `MISH_MAX_SSE`.

### scheduler_unavailable

**503.** Server dimulai tanpa penjadwalnya. Mulai ulang server; jika masalah berlanjut, laporkan versi
server dan core dari `GET /api/v1/version`.

### internal_error

**500.** Kesalahan server yang tidak terduga. Respons sengaja tidak memuat detail; baca baris log
server yang diawali `"level":"error"` dan laporkan bersama versi dari `GET /api/v1/version`.

## Kegagalan CLI

### cli

`mish` mencetak `error: <message>` dan tautan `docs:` di stderr, atau `{ "ok": false, "error": …,
"docs": … }` dengan `--json`. Pesannya menyebut langkah yang gagal; penyebab umumnya adalah:
- **Snapshot tidak ditemukan** — id tidak ada atau belum ada snapshot yang selesai. Jalankan
  `mish snapshots list`, atau berikan `--snapshot <id>`.
- **Direktori data tidak dapat dibaca atau ditulis** — periksa `MISH_DATA_DIR` (bawaan `./data`)
  dan izinnya.
- **Root atau pengecualian tidak valid** — jalur harus ada dan berada di bawah `MISH_ROOTS`; glob
  harus dapat diurai.
- **Core tidak berjalan** — `mish daemon` harus mendengarkan di `MISH_CORE_SOCKET` untuk perintah
  yang memanggil daemon.

Basis tautan berasal dari `MISH_DOCS_URL`, variabel yang sama dengan yang dipakai server.

## Startup dan konfigurasi

Kesalahan berikut dicetak ke log kontainer atau stderr proses, bukan dikembalikan sebagai kesalahan API.

### `could not persist API token to …`

Direktori data tidak dapat ditulis. Pasang volume yang dapat ditulis di `MISH_DATA_DIR` (file compose
memakai `/data`) atau atur `MISH_AUTH_TOKEN` sendiri.

### `core spawn failed: …` or `core exited; restarting`

Server tidak dapat menjalankan biner core. Pastikan `MISH_CORE_BIN` ada dan dapat dieksekusi, direktori
soket ada, dan proses memiliki cukup memori. Server menunggu lalu mencoba lagi, tetapi API tetap pada
`core_unavailable` sampai daemon berjalan.

### `no usable MISH_ROOTS; all scan requests will be rejected`

Tidak satu pun root yang dikonfigurasi ada di dalam kontainer. Atur `MISH_ROOTS` ke jalur yang
dipasang seperti `/host`, dan pastikan sistem file host dipasang hanya-baca di jalur tersebut.

### `MISH_DATA_DIR is empty`

Core menolak dimulai tanpa direktori data. Atur `MISH_DATA_DIR` (compose mengatur `/data`).

### Address already in use

Proses lain sedang memakai port tersebut. Ubah `MISH_PORT` (sisi host) atau `MISH_BIND` (sisi
kontainer), atau hentikan proses lain itu.

## Lihat juga

- [Konfigurasi](/id/configuration/) untuk setiap variabel `MISH_*`.
- [Keamanan](/id/security/) untuk model token, Host, dan proxy.
- [Pemecahan masalah](/id/troubleshooting/) untuk perbaikan berdasarkan gejala.
