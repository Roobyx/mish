import type { Translation } from "../../translate.js";
import type en from "../en/fileTypes.js";

const fileTypes: Translation<typeof en> = {
  title: "Jenis file utama",
  inScope: "{size} dalam cakupan",
  clearFilter: "Hapus filter",
  tooltip: {
    other: "{label} · {count} file · {size}",
  },
  groups: {
    photos: "Foto",
    videos: "Video",
    audio: "Audio",
    packages: "Paket",
    executables: "File eksekusi",
    documents: "Dokumen",
    caches: "Cache / log",
    others: "Lainnya",
  },
};

export default fileTypes;
