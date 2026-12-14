---
title: Panduan UI web
description: Setiap tampilan, mode warna, penelusuran ke dalam, pencarian, dan ekspor.
---

Klien web menampilkan data dari satu snapshot dan menjaga setiap tampilan tetap terhubung ke pilihan
yang sama.

## Tampilan

- **Drive** — tampilan bawaan. Satu kartu per sistem file host yang dipasang ke kontainer: bilah
  penggunaan dengan ruang kosong dan terpakai, jenis sistem file, ukuran dan usia snapshot terbaru,
  serta tindakan Buka/Pindai. Sebuah kartu hanya memindai sistem filenya sendiri.
- **Treemap** — persegi panjang yang dibuat sepersegi mungkin; luas = ukuran, susunan bersarang =
  hierarki. Klik untuk masuk lebih dalam, gunakan breadcrumb untuk keluar, arahkan kursor untuk
  melihat tooltip.
- **Sunburst / Icicle / Gelembung** — cara membaca hierarki yang sama secara radial, bertumpuk, dan
  dipadatkan.
- **Batang** — 25 entri teratas, beralih antara dialokasikan dan tampak.
- **Histogram** — jumlah file dan total ukuran per kelompok ukuran.
- **Ekstensi / Usia / Pemilik** — rincian teragregasi dengan batang proporsional.
- **Docker** — kartu kontainer, tabel mount, dan statistik CPU/memori langsung.
- **Duplikat** — file dengan metadata identik, diurutkan menurut ruang yang terbuang.
- **Perbedaan** — pilih snapshot baseline dan lihat jalur yang membesar/menyusut/ditambahkan/dihapus.

## Panel pohon

Panel di samping bagan adalah pohon dari seluruh snapshot, selalu berakar pada root tempat
pemindaian dimulai — bukan pada folder yang sedang Anda buka — sehingga jalur yang Anda telusuri
selalu terlihat dan baris cakupan saat ini disorot. Folder dibuka dengan tanda panah; setiap baris
memiliki ikon file/folder (ikon file diberi warna menurut ekstensi) sebagai pengganti kolom jenis,
dan dapat diurutkan menurut nama, dialokasikan, tampak, atau jumlah item.

## Statistik drive

Kepala panel bagan menampilkan sistem file dari snapshot yang dipilih: bilah penggunaan kecil
dengan ruang kosong, total, dan persentase terpakai, sehingga treemap dapat dibaca dengan
membandingkannya dengan drive asalnya.

## Mode warna

Warnai treemap menurut **ekstensi** atau menurut **ukuran**. Overlay mount/kontainer diberi label
sehingga bind mount dan volume mudah dikenali.

## Pencarian dan ekspor

Panel pencarian memfilter subtree saat ini menurut nama, ekstensi, jenis, dan rentang ukuran.
**Ekspor** mengunduh subtree sebagai CSV atau JSON.

## Status yang dapat dibagikan

Tampilan aktif, cakupan, mode warna, dan kueri pencarian dikodekan di hash URL
(`#view=icicle&scope=12&color=ext&q=log`), sehingga tautan ke tampilan mana pun dapat dibagikan.
