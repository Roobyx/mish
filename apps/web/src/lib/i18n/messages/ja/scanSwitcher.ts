import type { Translation } from "../../translate.js";
import type en from "../en/scanSwitcher.js";

const scanSwitcher: Translation<typeof en> = {
  selectSnapshot: "スナップショットを選択",
  noSnapshots: "スナップショットなし",
  snapshots: "スナップショット",
  optionMeta: "{size} · {ago}",
};

export default scanSwitcher;
