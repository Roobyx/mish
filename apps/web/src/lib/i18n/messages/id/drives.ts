import type { Translation } from "../../translate.js";
import type en from "../en/drives.js";

const drives: Translation<typeof en> = {
  reading: "Membaca sistem file host",
  readingEllipsis: "Membaca sistem file host…",
  noFilesystems:
    "Tidak ada sistem file host yang terlihat di {path}. Pasang drive sebagai hanya-baca di sana lalu muat ulang.",
  mountedUnder: {
    other: "{count} sistem file dipasang hanya-baca di bawah {path}",
  },
  refresh: "Segarkan",
  coreUnreachable:
    "Core tidak dapat dijangkau ({reason}) — hanya root yang dikonfigurasi yang ditampilkan.",
  systemMount: "Titik mount sistem",
  temperatureHint: "Suhu yang dilaporkan oleh sensor hwmon host",
  cardTabs: "Detail {name}",
  tabs: {
    usage: "Penggunaan",
    details: "Detail",
  },
  usedAria: "{percent} terpakai",
  freeOf: "{free} kosong dari {total}",
  usedPercent: "{used} terpakai · {percent}",
  capacityUnavailable: "Kapasitas tidak tersedia",
  noFsStats: "host tidak melaporkan statistik sistem file untuk mount ini",
  ioCumulative: "Penghitung I/O bersifat kumulatif sejak boot.",
  noCounters: "Tidak ada penghitung perangkat keras untuk mount ini.",
  scannedAgo: "{size} dipindai · {ago}",
  neverScanned: "belum pernah dipindai",
  scan: "Pindai",
  rescan: "Pindai ulang",
  scanning: "Memindai…",
  facts: {
    model: "Model",
    serial: "Nomor seri",
    device: "Perangkat",
    backedBy: "Didukung oleh",
    type: "Jenis",
    bus: "Bus",
    filesystem: "Sistem file",
    blockSize: "Ukuran blok",
    inodes: "Inode",
    read: "Dibaca",
    written: "Ditulis",
    busy: "Sibuk",
    inFlight: "Sedang diproses",
  },
  kinds: {
    hdd: "HDD",
    ssd: "SSD",
  },
  inodesValue: "{used} dari {total} ({percent})",
  ioValue: {
    other: "{size} · {ops} operasi",
  },
  busySinceBoot: "{percent} sejak boot",
  stats: {
    summary: "{free} kosong dari {total} · {percent} terpakai",
    detail: "{path} ({containerPath}) · {used} terpakai · {free} kosong dari {total}",
  },
  mounts: {
    absoluteRoot: "Root absolut",
  },
};

export default drives;
