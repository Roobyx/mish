import type { Translation } from "../../translate.js";
import type en from "../en/common.js";

const common: Translation<typeof en> = {
  language: "زبان",
  never: "کبھی نہیں",
  justNow: "ابھی ابھی",
  cancel: "منسوخ کریں",
  delete: "حذف کریں",
  open: "کھولیں",
  close: "بند کریں",
  closeDialog: "ڈائیلاگ بند کریں",
  howToFix: "ٹھیک کرنے کا طریقہ",
  selected: { one: "{count} منتخب", other: "{count} منتخب" },
  files: {
    one: "{count} فائل",
    other: "{count} فائلیں",
  },
  dirs: {
    one: "{count} فولڈر",
    other: "{count} فولڈرز",
  },
  items: {
    one: "{count} آئٹم",
    other: "{count} آئٹمز",
  },
  snapshots: {
    one: "{count} اسنیپ شاٹ",
    other: "{count} اسنیپ شاٹس",
  },
};

export default common;
