import type { Translation } from "../../translate.js";
import type en from "../en/progress.js";

const progress: Translation<typeof en> = {
  runningScans: "Laufende Scans",
  scanning: "Wird gescannt",
  starting: "wird gestartet…",
};

export default progress;
