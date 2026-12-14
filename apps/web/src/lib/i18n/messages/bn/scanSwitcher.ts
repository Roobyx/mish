import type { Translation } from "../../translate.js";
import type en from "../en/scanSwitcher.js";

const scanSwitcher: Translation<typeof en> = {
  selectSnapshot: "স্ন্যাপশট নির্বাচন করুন",
  noSnapshots: "কোনো স্ন্যাপশট নেই",
  snapshots: "স্ন্যাপশট",
  optionMeta: "{size} · {ago}",
};

export default scanSwitcher;
