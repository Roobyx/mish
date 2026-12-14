import type { Translation } from "../../translate.js";
import type en from "../en/scanSwitcher.js";

const scanSwitcher: Translation<typeof en> = {
  selectSnapshot: "Seleccionar instantánea",
  noSnapshots: "No hay instantáneas",
  snapshots: "Instantáneas",
  optionMeta: "{size} · {ago}",
};

export default scanSwitcher;
