import type { Translation } from "../../translate.js";
import type en from "../en/search.js";

const search: Translation<typeof en> = {
  name: "نام",
  namePlaceholder: "مشتمل ہے…",
  extension: "ایکسٹینشن",
  kind: "قسم",
  any: "کوئی بھی",
  kinds: {
    file: "فائل",
    directory: "فولڈر",
    symlink: "سِم لنک",
    special: "خاص",
  },
  minBytes: "کم از کم بائٹس",
  maxBytes: "زیادہ سے زیادہ بائٹس",
  search: "تلاش کریں",
  searching: "تلاش جاری ہے",
  searchingEllipsis: "تلاش جاری ہے…",
  noMatches: "کوئی نتیجہ نہیں ملا۔",
  allocated: "مختص",
  apparent: "ظاہری",
};

export default search;
