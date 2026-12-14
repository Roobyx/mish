import type { Translation } from "../../translate.js";
import type en from "../en/scanSwitcher.js";

const scanSwitcher: Translation<typeof en> = {
  selectSnapshot: "选择快照",
  noSnapshots: "没有快照",
  snapshots: "快照",
  optionMeta: "{size} · {ago}",
};

export default scanSwitcher;
