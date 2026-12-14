---
title: Integrasi Docker
description: Ukuran kontainer, image, dan volume, mount, serta statistik langsung secara hanya-baca.
---

mish berkomunikasi dengan Docker Engine API secara **hanya-baca** — hanya permintaan `GET`, tidak
pernah mengubah apa pun.

Integrasi ini opsional. Proxy soket hanya diperlukan untuk tampilan Docker; pemindaian dan semua
tampilan lain berfungsi tanpanya. Untuk berjalan tanpanya, hapus layanan `docker-socket-proxy`, atur
`MISH_DOCKER=false`, lalu hapus `DOCKER_HOST` dan `depends_on` dari `mish`.

## Apa yang dikumpulkan

| Sumber                                | Data                                                            |
| ------------------------------------- | --------------------------------------------------------------- |
| `/containers/json?size=1`             | daftar kontainer, `SizeRw`, `SizeRootFs`, image, status, label  |
| `/containers/{id}/json`               | mount (jenis, sumber, tujuan, RW)                               |
| `/containers/{id}/stats?stream=false` | CPU %, memori terpakai/batas, RX/TX jaringan, I/O blok          |
| `/images/json`, `/volumes`            | ukuran image dan volume                                         |

## Hak istimewa minimum

Jangan memasang `docker.sock` ke dalam aplikasi. File compose bawaan menjalankan
[`tecnativa/docker-socket-proxy`](https://github.com/Tecnativa/docker-socket-proxy) yang hanya
mengizinkan GET dan mengarahkan core ke sana:

```yaml
environment:
  DOCKER_HOST: tcp://docker-socket-proxy:2375
```

Proxy mengatur `POST=0` (hanya GET/HEAD) dan `EVENTS=0`. Memasang soket dengan `:ro` bukanlah
penghalang penulisan: inode soketnya memang hanya-baca, tetapi klien yang terhubung tetap dapat
mengirim permintaan API. Proxy-lah pengendalinya.

Atur `MISH_DOCKER=false` untuk menonaktifkan pengumpulan data Docker sepenuhnya; core tidak akan
menghubungi endpoint dan rute Docker API mengembalikan 404.

Kolektor menerima endpoint `unix://`, `tcp://`, dan `http://`.

## Mode kegagalan

Tidak ada soket, izin ditolak, atau Docker/Podman rootless → tampilan Docker melaporkan tidak
tersedia dan semua fitur lain tetap berjalan. Docker tidak pernah diwajibkan.
