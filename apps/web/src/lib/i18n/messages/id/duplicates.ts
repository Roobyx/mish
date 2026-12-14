import type { Translation } from "../../translate.js";
import type en from "../en/duplicates.js";

const duplicates: Translation<typeof en> = {
  matchMode: "Mode pencocokan duplikat",
  modes: {
    nameSize: "nama+ukuran",
    nameSizeMtime: "nama+ukuran+mtime",
  },
  scanningFor: "Mencari duplikat",
  scanning: "Memindai…",
  scanningLong: "Mencari duplikat…",
  summary: {
    other: "{count} grup · {wasted} terbuang",
  },
  empty: "Tidak ada file duplikat dalam cakupan ini.",
  count: "{count}×",
  wasted: "{size} terbuang",
  copyPath: "Salin jalur",
  copiedPath: "Jalur disalin",
  copy: "Salin",
  copied: "Disalin",
};

export default duplicates;
