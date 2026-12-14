---
title: Instalasi
description: Docker compose, Portainer, dan menjalankan dari kode sumber.
---

## Docker compose (disarankan)

```bash
git clone https://github.com/Roobyx/mish
cd mish
docker compose up -d --build
```

| Layanan               | Port   | Fungsi                                                                      |
| --------------------- | ------ | --------------------------------------------------------------------------- |
| `mish`                | `9543` | API + klien web (menyertakan core Rust)                                     |
| `mish-site`           | `3300` | Halaman utama + dokumentasi (kanonis 3000; ubah dengan `MISH_SITE_PORT`)    |
| `docker-socket-proxy` | —      | Akses Docker API hanya GET (opsional, hanya untuk tampilan Docker)          |

Sistem file host dipasang dengan bind mount secara hanya-baca, aplikasi berjalan sebagai pengguna
tanpa hak istimewa dengan hanya `CAP_DAC_READ_SEARCH`, dan tidak pernah memasang `docker.sock`
secara langsung. Port aplikasi secara bawaan dipublikasikan di loopback. Kontainer mengikat
`0.0.0.0:9543` agar Docker dapat meneruskan port; jika `MISH_AUTH_TOKEN` tidak diatur, token dibuat
di `/data/auth-token`. Baca dengan `docker compose exec mish cat /data/auth-token`.

`docker-socket-proxy` dan `mish-site` bersifat opsional. Proxy hanya memasok tampilan Docker; untuk
menghapusnya, hapus layanannya, atur `MISH_DOCKER=false`, lalu hapus `DOCKER_HOST` dan `depends_on`
dari `mish`. Pada Podman atau Docker rootless tidak ada `/var/run/docker.sock`, sehingga tampilan
Docker tetap tidak tersedia. `mish-site` hanya menyajikan dokumentasi ini.

Untuk akses LAN, atur `MISH_PUBLISH_ADDR=0.0.0.0`, `MISH_BIND=0.0.0.0:9543`, `MISH_AUTH_TOKEN`
yang kuat, dan `MISH_ALLOWED_HOSTS`; lihat [Keamanan](/id/security/).

## Portainer

Gunakan `deploy/compose/portainer-stack.yml`: **Stacks → Add stack → tempel/unggah → atur variabel
lingkungan → Deploy**. Lihat `deploy/compose/.env.example` untuk `MISH_PORT`,
`MISH_SITE_PORT`, `HOST_MOUNT`, `MISH_ROOTS`, `MISH_AUTH_TOKEN`,
`MISH_ALLOWED_HOSTS`, dan `DOCKER_HOST`.

## Biner CLI

Setiap [rilis GitHub](https://github.com/Roobyx/mish/releases/latest) melampirkan biner Linux statis
(musl) untuk `amd64` dan `arm64` beserta checksum `.sha256`: build yang sama dengan yang dijalankan
image Docker. Unduh `mish-<version>-linux-<arch>.tar.gz`, periksa dengan `sha256sum -c`, ekstrak,
lalu letakkan `mish` di `PATH` Anda. Biner ini dapat menjalankan pemindaian, TUI, dan daemon secara
mandiri; lihat [CLI](/id/cli/).

Biner ini tidak menyajikan UI web. Untuk itu, lihat [Tanpa kontainer](#tanpa-kontainer).

## Tanpa kontainer

UI web di port 9543 adalah server API Bun ditambah klien web yang sudah dibangun; server mengawasi
daemon `mish`. Rilis setelah 1.21.3 melampirkan keduanya sebagai `mish-web-<version>.tar.gz`
(`server/`, `web/` dan `package.json`; satu arsip untuk semua arsitektur). Ekstrak arsipnya, instal
[Bun](https://bun.sh), lalu jalankan server:

```bash
mkdir -p /opt/mish && tar -xzf mish-web-<version>.tar.gz -C /opt/mish --strip-components=1
MISH_DATA_DIR=/var/lib/mish \
MISH_ROOTS=/ \
MISH_CORE_BIN=/usr/local/bin/mish \
MISH_CORE_SOCKET=/tmp/mish.sock \
MISH_WEB_DIR=/opt/mish/web \
bun run /opt/mish/server/index.js
```

Tanpa `MISH_WEB_DIR` server tetap melayani API tetapi tidak menyajikan UI. README memuat unit
systemd dan daftar pemecahan masalah.

## Dari kode sumber

```bash
# Rust core + CLI
cargo build --workspace --release

# TypeScript (Bun workspaces)
bun install
bun run --filter '*' build
```

Jalankan daemon core dan server:

```bash
mish daemon --socket /tmp/mish.sock --data-dir ./data
MISH_ROOTS=/var/data \
MISH_DATA_DIR="$PWD/data" \
MISH_AUTH_TOKEN="$(openssl rand -hex 32)" \
MISH_CORE_SOCKET=/tmp/mish.sock \
MISH_WEB_DIR="$PWD/apps/web/dist" \
bun run --filter '@mish/server' start
```

`MISH_ROOTS` wajib diisi: tanpanya daemon menolak setiap pemindaian. Jika server mengikat alamat
non-loopback, server juga mewajibkan `MISH_AUTH_TOKEN`. `MISH_WEB_DIR` adalah yang menyajikan UI
web; tanpanya hanya API yang tersedia.

## Izin

Core membutuhkan akses **baca** yang luas ke sistem file yang dipindai. Sebaiknya jalankan sebagai
pengguna tanpa hak istimewa dengan `CAP_DAC_READ_SEARCH`, bukan sebagai root. Integrasi Docker juga
membutuhkan akses ke Docker API; gunakan proxy soket yang hanya mengizinkan GET.
