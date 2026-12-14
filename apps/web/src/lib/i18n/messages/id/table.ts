import type { Translation } from "../../translate.js";
import type en from "../en/table.js";

const table: Translation<typeof en> = {
  name: "Nama",
  allocated: "Dialokasikan",
  apparent: "Tampak",
  items: "Item",
  loadingFolders: "Memuat folder",
  loadingFolder: "Memuat folder",
  loadingCount: { other: "Memuat {count} folder…" },
  collapse: "Ciutkan",
  expand: "Perluas",
  docker: "docker",
  error: "kesalahan",
  noSnapshot: "Pilih snapshot untuk melihat pohonnya.",
  empty: "Tidak ada item dalam snapshot ini.",
};

export default table;
