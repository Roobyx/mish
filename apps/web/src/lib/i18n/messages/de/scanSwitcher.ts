import type { Translation } from "../../translate.js";
import type en from "../en/scanSwitcher.js";

const scanSwitcher: Translation<typeof en> = {
  selectSnapshot: "Snapshot auswählen",
  noSnapshots: "Keine Snapshots",
  snapshots: "Snapshots",
  optionMeta: "{size} · {ago}",
};

export default scanSwitcher;
