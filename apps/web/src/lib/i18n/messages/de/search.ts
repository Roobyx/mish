import type { Translation } from "../../translate.js";
import type en from "../en/search.js";

const search: Translation<typeof en> = {
  name: "Name",
  namePlaceholder: "enthält…",
  extension: "Endung",
  kind: "Art",
  any: "alle",
  kinds: {
    file: "Datei",
    directory: "Ordner",
    symlink: "Symlink",
    special: "Spezialdatei",
  },
  minBytes: "Min. Bytes",
  maxBytes: "Max. Bytes",
  search: "Suchen",
  searching: "Wird gesucht",
  searchingEllipsis: "Wird gesucht…",
  noMatches: "Keine Treffer.",
  allocated: "Belegt",
  apparent: "Scheinbar",
};

export default search;
