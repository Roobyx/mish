import type { Translation } from "../../translate.js";
import type en from "../en/progress.js";

const progress: Translation<typeof en> = {
  runningScans: "Varreduras em andamento",
  scanning: "Varrendo",
  starting: "iniciando…",
};

export default progress;
