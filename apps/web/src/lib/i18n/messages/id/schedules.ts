import type { Translation } from "../../translate.js";
import type en from "../en/schedules.js";

const schedules: Translation<typeof en> = {
  roots: "Root",
  cron: "Cron",
  enabled: "Aktif",
  add: "Tambah",
  adding: "Menambahkan…",
  help: "Format cron: menit jam tanggal bulan hari-dalam-minggu (5 kolom).",
  example: "Contoh: {cron} = setiap hari pukul 03.00.",
  needRoot: "Masukkan setidaknya satu jalur root.",
  cronFields: "Cron harus memiliki tepat 5 kolom.",
  refreshing: "Menyegarkan jadwal",
  refreshingEllipsis: "Menyegarkan jadwal…",
  loading: "Memuat jadwal",
  loadingEllipsis: "Memuat jadwal…",
  empty: "Belum ada jadwal yang dikonfigurasi.",
  statusEnabled: "aktif",
  statusDisabled: "nonaktif",
  next: "berikutnya: {time}",
  last: "terakhir: {time}",
  lastWithScan: "terakhir: {time} · {scanId}",
};

export default schedules;
