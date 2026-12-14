import type { Translation } from "../../translate.js";
import type en from "../en/duplicates.js";

const duplicates: Translation<typeof en> = {
  matchMode: "Vergleichsmodus für Duplikate",
  modes: {
    nameSize: "Name+Größe",
    nameSizeMtime: "Name+Größe+Änderungszeit",
  },
  scanningFor: "Duplikate werden gesucht",
  scanning: "Wird gescannt…",
  scanningLong: "Duplikate werden gesucht…",
  summary: {
    one: "{count} Gruppe · {wasted} verschwendet",
    other: "{count} Gruppen · {wasted} verschwendet",
  },
  empty: "In diesem Bereich wurden keine doppelten Dateien gefunden.",
  count: "{count}×",
  wasted: "{size} verschwendet",
  copyPath: "Pfad kopieren",
  copiedPath: "Pfad kopiert",
  copy: "Kopieren",
  copied: "Kopiert",
};

export default duplicates;
