import type { Translation } from "../../translate.js";
import type en from "../en/common.js";

const common: Translation<typeof en> = {
  language: "ভাষা",
  never: "কখনও না",
  justNow: "এইমাত্র",
  cancel: "বাতিল করুন",
  delete: "মুছুন",
  open: "খুলুন",
  close: "বন্ধ করুন",
  closeDialog: "ডায়ালগ বন্ধ করুন",
  howToFix: "কীভাবে ঠিক করবেন",
  selected: { one: "{count}টি নির্বাচিত", other: "{count}টি নির্বাচিত" },
  files: { one: "{count}টি ফাইল", other: "{count}টি ফাইল" },
  dirs: { one: "{count}টি ফোল্ডার", other: "{count}টি ফোল্ডার" },
  items: { one: "{count}টি আইটেম", other: "{count}টি আইটেম" },
  snapshots: { one: "{count}টি স্ন্যাপশট", other: "{count}টি স্ন্যাপশট" },
};

export default common;
