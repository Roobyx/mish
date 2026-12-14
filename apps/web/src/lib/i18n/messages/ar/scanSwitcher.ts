import type { Translation } from "../../translate.js";
import type en from "../en/scanSwitcher.js";

const scanSwitcher: Translation<typeof en> = {
  selectSnapshot: "اختيار لقطة",
  noSnapshots: "لا توجد لقطات",
  snapshots: "اللقطات",
  optionMeta: "{size} · {ago}",
};

export default scanSwitcher;
