import type { Translation } from "../../translate.js";
import type en from "../en/common.js";

const common: Translation<typeof en> = {
  language: "भाषा",
  never: "कभी नहीं",
  justNow: "अभी-अभी",
  cancel: "रद्द करें",
  delete: "हटाएँ",
  open: "खोलें",
  close: "बंद करें",
  closeDialog: "डायलॉग बंद करें",
  howToFix: "ठीक कैसे करें",
  selected: { one: "{count} चयनित", other: "{count} चयनित" },
  files: { one: "{count} फ़ाइल", other: "{count} फ़ाइलें" },
  dirs: { one: "{count} फ़ोल्डर", other: "{count} फ़ोल्डर" },
  items: { one: "{count} आइटम", other: "{count} आइटम" },
  snapshots: { one: "{count} स्नैपशॉट", other: "{count} स्नैपशॉट" },
};

export default common;
