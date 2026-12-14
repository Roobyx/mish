import type { Translation } from "../../translate.js";
import type en from "../en/launcher.js";

const launcher: Translation<typeof en> = {
  hint: "Das Dateisystem des Hosts ist schreibgeschützt unter {path} eingehängt. Wählen Sie ein Laufwerk oder einen Einhängepunkt aus oder geben Sie einen oder mehrere Pfade ein (einer pro Zeile oder durch Kommas getrennt). Scans sind schreibgeschützt.",
  mountsLegend: "Laufwerk / Einhängepunkt auf dem Host",
  unknownFs: "unbekanntes Dateisystem",
  systemMount: "System-Einhängepunkt",
  selected: "Ausgewählt",
  rootPaths: "Startpfade",
  scan: "Scannen",
  scanning: "Wird gescannt…",
  crossFs:
    "Andere eingehängte Dateisysteme einbeziehen (sonst endet der Scan an Dateisystemgrenzen)",
  exclude: "Pfade ausschließen (Globs, einer pro Zeile oder durch Kommas getrennt)",
  starting: "Scan wird gestartet",
  startingEllipsis: "Scan wird gestartet…",
  needRoot: "Geben Sie mindestens einen Startpfad ein.",
};

export default launcher;
