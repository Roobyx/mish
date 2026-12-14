---
title: Pemecahan masalah
description: Atasi tampilan Docker yang kosong, port yang sudah dipakai, pemindaian yang gagal, dan snapshot yang hilang.
---

Setiap kesalahan API memiliki kode yang stabil, pesan yang mudah dibaca, dan tautan ke solusinya.
Daftar lengkapnya ada di [Kesalahan](/id/errors/); halaman ini membahas kasus umum berdasarkan gejala.

## Tampilan Docker kosong

Soket Docker tidak dapat dijangkau. Periksa apakah `docker-socket-proxy` berjalan dan
`DOCKER_HOST` mengarah ke sana (`tcp://docker-socket-proxy:2375`). Dukungan untuk Docker rootless
dan Podman bersifat upaya terbaik.

## Pemindaian melewatkan file

Core tidak memiliki izin baca pada beberapa direktori. Jalankan sebagai root atau berikan
`CAP_DAC_READ_SEARCH`. Entri yang tidak dapat dibaca dicatat sebagai kesalahan dan pemindaian
berlanjut; periksa jumlah `errors` pada snapshot.

## Core tampil sebagai "idle"

Server belum terhubung ke daemon. Pastikan `MISH_CORE_SOCKET` sama dengan soket yang diikat
daemon, dan `MISH_CORE_BIN` mengarah ke biner `mish`.

## Port situs sudah dipakai

Atur `MISH_SITE_PORT` ke port host yang kosong (port kanonisnya 3000).

## Ukuran berbeda dari `du`

Secara bawaan mish melaporkan ukuran **dialokasikan** (`st_blocks * 512`) dan menghitung hardlink
sekali. Bandingkan dengan `du` (juga dialokasikan, memperhitungkan hardlink), bukan dengan
`du --apparent-size`. File sparse melaporkan kedua metrik.

## Mengatur ulang indeks

Hentikan stack dan hapus volume data, lalu pindai ulang. mish tidak pernah menyentuh file yang
dipindai.
