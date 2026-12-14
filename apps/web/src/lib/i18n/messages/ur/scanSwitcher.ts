import type { Translation } from "../../translate.js";
import type en from "../en/scanSwitcher.js";

const scanSwitcher: Translation<typeof en> = {
  selectSnapshot: "اسنیپ شاٹ منتخب کریں",
  noSnapshots: "کوئی اسنیپ شاٹ نہیں",
  snapshots: "اسنیپ شاٹس",
  optionMeta: "{size} · {ago}",
};

export default scanSwitcher;
