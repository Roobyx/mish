import type { Translation } from "../../translate.js";
import type en from "../en/search.js";

const search: Translation<typeof en> = {
  name: "الاسم",
  namePlaceholder: "يحتوي على…",
  extension: "الامتداد",
  kind: "النوع",
  any: "الكل",
  kinds: {
    file: "ملف",
    directory: "مجلد",
    symlink: "رابط رمزي",
    special: "خاص",
  },
  minBytes: "الحد الأدنى بالبايت",
  maxBytes: "الحد الأقصى بالبايت",
  search: "بحث",
  searching: "جارٍ البحث",
  searchingEllipsis: "جارٍ البحث…",
  noMatches: "لا توجد نتائج مطابقة.",
  allocated: "المخصص",
  apparent: "الظاهري",
};

export default search;
