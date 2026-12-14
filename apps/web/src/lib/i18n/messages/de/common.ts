import type { Translation } from "../../translate.js";
import type en from "../en/common.js";

const common: Translation<typeof en> = {
  language: "Sprache",
  never: "nie",
  justNow: "gerade eben",
  cancel: "Abbrechen",
  delete: "Löschen",
  open: "Öffnen",
  close: "Schließen",
  closeDialog: "Dialog schließen",
  howToFix: "Lösung",
  selected: { one: "{count} ausgewählt", other: "{count} ausgewählt" },
  files: { one: "{count} Datei", other: "{count} Dateien" },
  dirs: { one: "{count} Ordner", other: "{count} Ordner" },
  items: { one: "{count} Element", other: "{count} Elemente" },
  snapshots: { one: "{count} Snapshot", other: "{count} Snapshots" },
};

export default common;
