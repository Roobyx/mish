import type { Translation } from "../../translate.js";
import type en from "../en/scanSwitcher.js";

const scanSwitcher: Translation<typeof en> = {
  selectSnapshot: "स्नैपशॉट चुनें",
  noSnapshots: "कोई स्नैपशॉट नहीं",
  snapshots: "स्नैपशॉट",
  optionMeta: "{size} · {ago}",
};

export default scanSwitcher;
