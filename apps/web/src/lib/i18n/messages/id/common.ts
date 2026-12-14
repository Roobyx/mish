import type { Translation } from "../../translate.js";
import type en from "../en/common.js";

const common: Translation<typeof en> = {
  language: "Bahasa",
  never: "tidak pernah",
  justNow: "baru saja",
  cancel: "Batal",
  delete: "Hapus",
  open: "Buka",
  close: "Tutup",
  closeDialog: "Tutup dialog",
  howToFix: "Cara memperbaiki",
  selected: { other: "{count} dipilih" },
  files: { other: "{count} file" },
  dirs: { other: "{count} folder" },
  items: { other: "{count} item" },
  snapshots: { other: "{count} snapshot" },
};

export default common;
