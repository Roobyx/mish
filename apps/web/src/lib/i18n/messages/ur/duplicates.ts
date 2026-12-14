import type { Translation } from "../../translate.js";
import type en from "../en/duplicates.js";

const duplicates: Translation<typeof en> = {
  matchMode: "ڈپلیکیٹ مماثلت کا موڈ",
  modes: {
    nameSize: "نام+سائز",
    nameSizeMtime: "نام+سائز+mtime",
  },
  scanningFor: "ڈپلیکیٹس تلاش کیے جا رہے ہیں",
  scanning: "اسکین ہو رہا ہے…",
  scanningLong: "ڈپلیکیٹس تلاش کیے جا رہے ہیں…",
  summary: {
    one: "{count} گروپ · {wasted} ضائع",
    other: "{count} گروپس · {wasted} ضائع",
  },
  empty: "اس دائرہ کار میں کوئی ڈپلیکیٹ فائل نہیں ملی۔",
  count: "{count}×",
  wasted: "{size} ضائع",
  copyPath: "پاتھ کاپی کریں",
  copiedPath: "پاتھ کاپی ہو گیا",
  copy: "کاپی کریں",
  copied: "کاپی ہو گیا",
};

export default duplicates;
