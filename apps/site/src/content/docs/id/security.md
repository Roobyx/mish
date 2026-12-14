---
title: Keamanan & privasi
description: Pemindaian hanya-baca, autentikasi token, Docker dengan hak istimewa minimum, dan validasi jalur.
---

## Pemindaian hanya-baca

mish tidak pernah menghapus, memindahkan, atau memodifikasi file yang dipindai. Penulisan hanya
terjadi di direktori datanya sendiri (snapshot dan katalog).

Pengelolaan snapshot bersifat destruktif terhadap **data aplikasi**, bukan terhadap file yang
dipindai: `DELETE /api/v1/scans/:id`, `POST /api/v1/gc`, dan `mish snapshots delete|gc` menghapus
snapshot. Lindungi API sebagaimana mestinya.

## Autentikasi dan eksposur jaringan

Secara bawaan server mengikat `127.0.0.1:9543`. Bind loopback boleh berjalan tanpa autentikasi;
bind lainnya mewajibkan token. Jika `MISH_AUTH_TOKEN` tidak diatur, server membuatnya dan
menyimpannya ke `<dataDir>/auth-token` (mode `0600`). Atur token Anda sendiri agar akses tetap stabil.

Secara bawaan file compose hanya memublikasikan di loopback, tetapi kontainer mendengarkan di
`0.0.0.0:9543` agar Docker dapat meneruskan port. Bind non-loopback itu berarti kunjungan pertama
akan meminta token yang dibuat otomatis; baca dengan:

```bash
docker compose exec mish cat /data/auth-token
```

Untuk akses LAN:

1. Atur `MISH_PUBLISH_ADDR=0.0.0.0` dan `MISH_BIND=0.0.0.0:9543`.
2. Atur `MISH_AUTH_TOKEN` yang kuat (`openssl rand -hex 32`). API mewajibkan
   `Authorization: Bearer <token>`.
3. Atur `MISH_ALLOWED_HOSTS` ke hostname/IP yang dipakai klien.
4. Akhiri TLS di reverse proxy. Atur `MISH_TRUST_PROXY=true` hanya jika proxy tersebut
   dipercaya untuk mengatur `X-Forwarded-Host`/`X-Forwarded-For`.

API juga menolak permintaan tidak aman lintas origin dan body POST/PUT/PATCH yang bukan JSON, serta
menerapkan allowlist Host untuk mengurangi risiko DNS rebinding. Endpoint health tetap tanpa
autentikasi untuk healthcheck kontainer.

## Validasi jalur

`MISH_ROOTS` adalah allowlist. Core mengkanonikalkan setiap root pemindaian yang diminta
(menyelesaikan symlink) dan menolak apa pun yang tidak sama dengan atau berada di bawah root yang
diizinkan. Jika tidak ada root yang dikonfigurasi, pemindaian ditolak. Buat daftarnya sesempit mungkin.

## Izin

Core membutuhkan akses **baca** yang luas ke sistem file yang dipindai. Kontainer berjalan sebagai
pengguna `mish` tanpa hak istimewa dengan hanya `CAP_DAC_READ_SEARCH`; sistem file host dipasang
hanya-baca. Jangan menambahkan kapabilitas tulis atau memasang jalur host sebagai baca-tulis.

## Docker

Hanya permintaan `GET` yang dikirim ke Docker Engine API. File compose mengarahkan aplikasi melalui
proxy soket yang hanya mengizinkan GET (`POST=0`); proxy adalah satu-satunya layanan yang menyentuh
`docker.sock`. Atur `MISH_DOCKER=false` untuk menonaktifkan integrasi Docker sepenuhnya.

Memasang `docker.sock` sebagai hanya-baca **tidak** mencegah penulisan ke API: `:ro` hanya melindungi
inode soket. Proxy-lah pengendali yang sebenarnya.

## Tanpa telemetri

Tidak ada panggilan jaringan eksternal saat berjalan. mish sepenuhnya dapat bekerja offline.

## Melaporkan kerentanan

Laporkan masalah keamanan secara pribadi kepada pengelola, bukan dengan membuka isu publik.
Sertakan versi, bentuk deployment, dan reproduksi minimal. Lihat `SECURITY.md` di repositori untuk
kebijakan pengungkapan terbaru.
