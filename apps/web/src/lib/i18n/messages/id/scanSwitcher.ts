import type { Translation } from "../../translate.js";
import type en from "../en/scanSwitcher.js";

const scanSwitcher: Translation<typeof en> = {
  selectSnapshot: "Pilih snapshot",
  noSnapshots: "Tidak ada snapshot",
  snapshots: "Snapshot",
  optionMeta: "{size} · {ago}",
};

export default scanSwitcher;
