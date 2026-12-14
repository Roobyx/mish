---
title: Memulai
description: Pindai sistem file dan jelajahi di browser dalam beberapa menit.
---

mish menjawab satu pertanyaan dengan cepat: **ke mana perginya ruang disk saya?** mish memindai dan
mengindeks sistem file menjadi snapshot yang tidak dapat diubah, lalu menyajikan klien web
interaktif dan CLI yang mengutamakan JSON.

## 1. Jalankan

```bash
docker compose up -d --build
```

- Klien web + API: <http://localhost:9543>
- Halaman utama + dokumentasi: <http://localhost:3300>

Secara bawaan file compose hanya memublikasikan di loopback, memasang `docker-socket-proxy` yang
hanya mengizinkan GET, dan menjalankan aplikasi sebagai pengguna tanpa hak istimewa. Kontainer
mengikat `0.0.0.0:9543` agar Docker dapat meneruskan port, sehingga kunjungan pertama akan meminta
token API yang dibuat otomatis:

```bash
docker compose exec mish cat /data/auth-token
```

Atur `MISH_AUTH_TOKEN` untuk memilih token Anda sendiri. Untuk akses LAN, atur juga
`MISH_ALLOWED_HOSTS`; lihat [Keamanan](/id/security/).

## 2. Pindai sesuatu

Buka klien web lalu tekan **Pindai**, atau gunakan API. Root harus berada di dalam `MISH_ROOTS`
(bawaannya `/host`):

```bash
curl -s -X POST http://localhost:9543/api/v1/scans \
  -H 'content-type: application/json' \
  -d '{"roots":["/host/etc"]}'
```

Jika `MISH_AUTH_TOKEN` diatur, tambahkan `-H "Authorization: Bearer $MISH_AUTH_TOKEN"`.

## 3. Jelajahi

- **Treemap** — luas area adalah ukuran; klik sebuah persegi panjang untuk masuk lebih dalam.
- **Sunburst / Icicle / Gelembung** — cara lain membaca hierarki yang sama.
- **Batang / Histogram / Ekstensi / Usia / Pemilik** — tampilan berperingkat dan teragregasi.
- **Docker** — ukuran per kontainer, mount, dan statistik langsung.
- **Duplikat / Perbedaan** — kandidat pembersihan dan pertumbuhan di antara dua snapshot.

## Selanjutnya

- [Instalasi](/id/installation/) — compose, Portainer, biner.
- [Panduan UI web](/id/web-ui/) — setiap tampilan dan mode warna.
- [Referensi CLI](/id/cli/) — seluruh perintah yang tersedia.
