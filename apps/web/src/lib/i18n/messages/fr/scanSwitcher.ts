import type { Translation } from "../../translate.js";
import type en from "../en/scanSwitcher.js";

const scanSwitcher: Translation<typeof en> = {
  selectSnapshot: "Sélectionner un instantané",
  noSnapshots: "Aucun instantané",
  snapshots: "Instantanés",
  optionMeta: "{size} · {ago}",
};

export default scanSwitcher;
