import type { Translation } from "../../translate.js";
import type en from "../en/progress.js";

const progress: Translation<typeof en> = {
  runningScans: "Analyses en cours",
  scanning: "Analyse",
  starting: "démarrage…",
};

export default progress;
