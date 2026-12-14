import type { Translation } from "../../translate.js";
import type en from "../en/diff.js";

const diff: Translation<typeof en> = {
  baseline: "Vergleichsbasis",
  baselineScan: "Basis-Scan",
  selectBaseline: "Vergleichsbasis auswählen",
  comparingSnapshots: "Snapshots werden verglichen",
  comparing: "Wird verglichen…",
  noCandidates: "Keine weiteren abgeschlossenen Scans zum Vergleichen vorhanden.",
  pickBaseline: "Wählen Sie einen Basis-Scan zum Vergleichen aus.",
  before: "Vorher",
  after: "Nachher",
  delta: "Δ",
  added: "Hinzugefügt",
  removed: "Entfernt",
  sections: {
    grown: "Gewachsen",
    shrunk: "Geschrumpft",
    added: "Hinzugefügt",
    removed: "Entfernt",
  },
  none: "Keine.",
  path: "Pfad",
  size: "Größe",
  showingFirst: "Die ersten {shown} von {total} werden angezeigt.",
};

export default diff;
