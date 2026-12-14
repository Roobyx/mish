---
title: Ikhtisar
description: Apa yang diindeks mish, bagaimana snapshot disimpan, dan dari mana harus memulai.
---

mish menjawab satu pertanyaan: ke mana perginya ruang disk? mish memindai sistem file menjadi
snapshot yang tidak dapat diubah, menyajikan klien web interaktif dari daemon tanpa antarmuka, dan
menyediakan indeks yang sama melalui CLI yang mengutamakan JSON.

## Mulai di sini

- [Memulai](/id/getting-started/): jalankan stack compose, pindai sebuah jalur, buka petanya.
- [Instalasi](/id/installation/): compose, Portainer, dan dari kode sumber.
- [Panduan UI web](/id/web-ui/): setiap tampilan, mode warna, dan penelusuran ke dalam.

## Apa itu snapshot

Snapshot adalah direktori berisi file datar, bukan database. Kueri membacanya; kueri tidak pernah
menjelajahi ulang sistem file.

Isinya empat file datar:

- `manifest.json`: metadata, statistik, tabel ekstensi, dan kesalahan pemindaian.
- `nodes.bin`: rekaman node berukuran tetap, dengan indeks pre-order sebagai id.
- `names.bin`: nama-nama yang digabungkan.
- `subtree.bin`: satu ukuran subtree u32 per node.

Node dikeluarkan secara pre-order, sehingga setiap subtree adalah rentang id yang berurutan.
`subtree_size` dihitung saat kembali naik selama pemindaian. Satu kolom itu membuat total sebuah
folder cukup dibaca sekali.

## Dokumentasi lainnya

- [Arsitektur](/id/architecture/): batas proses, format indeks, dan alur data.
- [CLI](/id/cli/): setiap perintah, kontrak JSON, dan tampilan terminal.
- [API](/id/api/): endpoint REST dan SSE untuk klien web.
- [Docker](/id/docker/): apa yang dikumpulkan dan cara menjaga soket tetap hanya-baca.
- [Konfigurasi](/id/configuration/): variabel lingkungan dan nilai bawaan.
- [Keamanan](/id/security/): jaminan hanya-baca, izin, dan eksposur jaringan.
- [Pemecahan masalah](/id/troubleshooting/): mode kegagalan dan apa yang perlu diperiksa terlebih dahulu.
