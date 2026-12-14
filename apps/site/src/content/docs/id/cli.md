---
title: Referensi CLI
description: Perintah-perintah mish, mengutamakan JSON dan hanya-baca.
---

Setiap perintah menerima `--json` dan menulis satu objek JSON ke stdout. Flag global: `--data-dir`,
`--snapshot`.

| Perintah                       | Fungsi                                                                                                                                       |
| ------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `mish scan <path...>`          | Pindai dan indeks jalur (`--incremental`, `--one-file-system`, `--follow-symlinks`, `--exclude <glob>`, `--apparent`, `--threads N`)         |
| `mish daemon`                  | Jalankan daemon JSON-RPC melalui soket Unix (`--socket`, `--data-dir`)                                                                       |
| `mish ls [path]`               | Daftar anak (`--sort`, `--limit`)                                                                                                            |
| `mish du [path]`               | Ukuran subtree (`--depth`, `--apparent`)                                                                                                     |
| `mish top [path]`              | Entri terbesar (`-n`, `--kind`, `--metric alloc\|apparent\|items`)                                                                           |
| `mish find [path]`             | Filter menurut `--size`, `--mtime`, `--ext`, `--owner`, `--dupe`                                                                             |
| `mish tree [path]`             | Cetak hierarki (`--depth`)                                                                                                                   |
| `mish tui [path]`              | Telusuri anak sebagai batang berukuran (`--limit`, `--metric`, `--sort`)                                                                     |
| `mish ext [path]`              | Rincian per ekstensi                                                                                                                         |
| `mish diff <a> <b>`            | Pertumbuhan/penyusutan di antara snapshot                                                                                                    |
| `mish docker`                  | Kontainer, ukuran, mount (`--stats`)                                                                                                         |
| `mish export <snap>`           | Ekspor (`--format csv\|json`)                                                                                                                |
| `mish snapshots`               | `list`, `delete <id>`, `gc --keep N`                                                                                                         |
| `mish config`                  | `get`, `set <key> <value>`                                                                                                                   |
| `mish completions <shell>`     | Pelengkapan shell                                                                                                                            |

## Metrik

- **allocated** (`sizeAlloc`) — blok yang benar-benar terpakai (`st_blocks * 512`); bawaan.
- **apparent** (`sizeApparent`) — ukuran file logis.

File hardlink dihitung sekali untuk total yang dialokasikan; file sparse melaporkan kedua metrik.

## Tampilan terminal

`mish tui [path]` adalah tampilan terminal interaktif: menampilkan anak dari sebuah jalur sebagai
batang berukuran dan membaca satu perintah baris setiap kali, sehingga berfungsi melalui SSH, di
dalam pipe, dan di terminal tanpa lapisan termios. Baris kosong menggulir satu halaman ke bawah;
angka saja membuka anak dengan nomor tersebut.

```text
<enter> | j   page down        k        page up
u | ..        go to the parent g        go to the snapshot root
o | <n>       open child n     s        cycle the sort order
m             cycle the metric + | -    wider / narrower bars
q             quit
```

`--json` mengeluarkan satu halaman sebagai JSON lalu keluar, sehingga tampilan yang sama dapat
dipakai dalam skrip.

## Contoh

```bash
mish scan / --json
mish top / -n 25 --metric alloc --json
mish find / --size +1G --mtime -180d --json
mish diff <older> <newer> --json
mish snapshots gc --keep 3 --json
```
