import type { Translation } from "../../translate.js";
import type en from "../en/scanSwitcher.js";

const scanSwitcher: Translation<typeof en> = {
  selectSnapshot: "Selecionar instantâneo",
  noSnapshots: "Nenhum instantâneo",
  snapshots: "Instantâneos",
  optionMeta: "{size} · {ago}",
};

export default scanSwitcher;
