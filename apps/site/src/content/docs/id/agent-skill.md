---
title: Skill agen
description: Kendalikan mish dengan aman dari agen AI — mengutamakan JSON dan hanya-baca.
---

`skills/mish/` adalah Skill kelas satu yang memungkinkan agen menyelidiki penggunaan disk dengan aman.

## Kapan digunakan

- Disk penuh atau hampir penuh.
- "Apa yang memakan ruang di bawah `/var`?"
- Audit disk Docker (ukuran kontainer/image/volume dan mount).
- File besar dan lama (usang) sebagai kandidat pembersihan.

## Alur kerja inti

```bash
mish scan /var --json
mish du /var --depth 3 --json
mish top /var -n 50 --json
mish find /var --size +1G --mtime -180d --json
mish docker --json
```

Selalu sertakan `--json` jika keluarannya dipakai oleh langkah berikutnya. Lihat `reference.md` milik
skill untuk setiap perintah dan endpoint, dan `examples.md` untuk resep tugas.

## Keamanan

- **Hanya-baca.** mish tidak pernah menghapus atau memindahkan file, dan tidak menyediakan operasi
  destruktif.
- Jangan pernah menjalankan pembersihan destruktif (`rm`, `docker prune`) berdasarkan hasil tanpa
  konfirmasi eksplisit dari manusia. Laporkan kandidatnya; biarkan manusia yang bertindak.
- Hormati pengecualian yang dikonfigurasi dan root yang diindeks.
