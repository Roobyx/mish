import type { Translation } from "../../translate.js";
import type en from "../en/fileTypes.js";

const fileTypes: Translation<typeof en> = {
  title: "Wichtigste Dateitypen",
  inScope: "{size} im Bereich",
  clearFilter: "Filter entfernen",
  tooltip: {
    one: "{label} · {count} Datei · {size}",
    other: "{label} · {count} Dateien · {size}",
  },
  groups: {
    photos: "Fotos",
    videos: "Videos",
    audio: "Audio",
    packages: "Pakete",
    executables: "Ausführbare Dateien",
    documents: "Dokumente",
    caches: "Caches / Protokolle",
    others: "Sonstige",
  },
};

export default fileTypes;
