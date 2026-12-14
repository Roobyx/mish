import type { Translation } from "../../translate.js";
import type en from "../en/scanState.js";

const scanState: Translation<typeof en> = {
  queued: "En cola",
  running: "En ejecución",
  completed: "Completado",
  failed: "Error",
  cancelled: "Cancelado",
};

export default scanState;
