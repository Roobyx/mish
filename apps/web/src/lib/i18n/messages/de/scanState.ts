import type { Translation } from "../../translate.js";
import type en from "../en/scanState.js";

const scanState: Translation<typeof en> = {
  queued: "In Warteschlange",
  running: "Läuft",
  completed: "Abgeschlossen",
  failed: "Fehlgeschlagen",
  cancelled: "Abgebrochen",
};

export default scanState;
