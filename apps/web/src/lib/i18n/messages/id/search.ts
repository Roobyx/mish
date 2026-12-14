import type { Translation } from "../../translate.js";
import type en from "../en/search.js";

const search: Translation<typeof en> = {
  name: "Nama",
  namePlaceholder: "berisi…",
  extension: "Ekstensi",
  kind: "Jenis",
  any: "semua",
  kinds: {
    file: "file",
    directory: "direktori",
    symlink: "symlink",
    special: "khusus",
  },
  minBytes: "Byte min.",
  maxBytes: "Byte maks.",
  search: "Cari",
  searching: "Mencari",
  searchingEllipsis: "Mencari…",
  noMatches: "Tidak ada yang cocok.",
  allocated: "Dialokasikan",
  apparent: "Tampak",
};

export default search;
