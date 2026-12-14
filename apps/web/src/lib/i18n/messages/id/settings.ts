import type { Translation } from "../../translate.js";
import type en from "../en/settings.js";

const settings: Translation<typeof en> = {
  intro: "Status runtime dan pengelolaan snapshot.",
  runtime: {
    title: "Runtime",
    status: "status",
    apiServer: "Server API",
    unreachable: "tidak dapat dijangkau",
    connecting: "menghubungkan…",
    protocolUptime: "protokol v{protocol} · waktu aktif {uptime}",
    waitingHealth: "Menunggu respons kesehatan pertama.",
    scanCore: "Core pemindaian",
    connected: "terhubung",
    idle: "menganggur",
    unknown: "tidak diketahui",
    noHealth: "Belum ada informasi kesehatan.",
    access: "Akses",
    readOnly: "hanya-baca",
    privacy: "Tanpa telemetri · snapshot tetap berada di host ini.",
  },
  appearance: {
    title: "Tampilan",
    storedHere: "disimpan di browser ini",
  },
  manage: {
    title: "Pengelolaan pemindaian",
    selectAll: "Pilih semua",
    exportCsv: "Ekspor CSV",
    exportCsvHint: "Pilih tepat satu snapshot yang selesai untuk mengekspornya sebagai CSV",
    gc: "GC · simpan 3",
    gcHint: "Hapus semua snapshot kecuali 3 yang terbaru",
    empty: "Belum ada snapshot. Mulai dengan <strong>+ Pindai baru</strong> di header.",
    select: "Pilih",
    selectRoot: "Pilih {root}",
    root: "Root",
    state: "Status",
    time: "Waktu",
    size: "Ukuran",
    items: "Item",
    actions: "Tindakan",
    filesDirs: "{files} · {dirs}",
    exportAsCsv: "Ekspor sebagai CSV",
    exportRootAsCsv: "Ekspor {root} sebagai CSV",
    exported: "{root} diekspor sebagai CSV",
    deleted: { other: "{count} snapshot dihapus." },
    gcRemoved: {
      other: "Pengumpulan sampah menghapus {count} snapshot.",
    },
    hint: "Menghapus snapshot akan menghapus indeks dan manifesnya. File yang dipindai tidak pernah diubah.",
    completedAvailable: {
      other: "{count} snapshot selesai tersedia.",
    },
  },
  confirmDelete: {
    title: "Hapus snapshot",
    subtitle: "File yang dipindai tidak pernah disentuh.",
    body: {
      other: "Hapus {count} snapshot? Indeks dan manifes akan dihapus dari direktori data.",
    },
    deleting: "Menghapus…",
  },
  confirmGc: {
    title: "Pengumpulan sampah",
    subtitle: "Simpan 3 snapshot terbaru.",
    body: "Hapus semua snapshot kecuali 3 yang terbaru? File yang dipindai tidak pernah disentuh.",
    collecting: "Mengumpulkan…",
    run: "Jalankan GC",
  },
  language: {
    hint: "Dideteksi dari browser Anda hingga Anda memilih bahasa.",
  },
  uptime: {
    minutes: "{m} mnt",
    hoursMinutes: "{h} j {m} mnt",
    daysHours: "{d} hr {h} j",
  },
};

export default settings;
