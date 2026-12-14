import type { Translation } from "../../translate.js";
import type en from "../en/duplicates.js";

const duplicates: Translation<typeof en> = {
  matchMode: "وضع مطابقة التكرارات",
  modes: {
    nameSize: "الاسم+الحجم",
    nameSizeMtime: "الاسم+الحجم+mtime",
  },
  scanningFor: "جارٍ البحث عن التكرارات",
  scanning: "جارٍ الفحص…",
  scanningLong: "جارٍ البحث عن التكرارات…",
  summary: {
    zero: "لا توجد مجموعات · {wasted} مهدرة",
    one: "مجموعة واحدة · {wasted} مهدرة",
    two: "مجموعتان · {wasted} مهدرة",
    few: "{count} مجموعات · {wasted} مهدرة",
    many: "{count} مجموعةً · {wasted} مهدرة",
    other: "{count} مجموعة · {wasted} مهدرة",
  },
  empty: "لم يتم العثور على ملفات مكررة في هذا النطاق.",
  count: "{count}×",
  wasted: "{size} مهدرة",
  copyPath: "نسخ المسار",
  copiedPath: "تم نسخ المسار",
  copy: "نسخ",
  copied: "تم النسخ",
};

export default duplicates;
