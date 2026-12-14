import type { Translation } from "../../translate.js";
import type en from "../en/progress.js";

const progress: Translation<typeof en> = {
  runningScans: "Escaneos en curso",
  scanning: "Escaneando",
  starting: "iniciando…",
};

export default progress;
