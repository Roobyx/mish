import type { Translation } from "../../translate.js";
import type en from "../en/fileTypes.js";

const fileTypes: Translation<typeof en> = {
  title: "أنواع الملفات الرئيسية",
  inScope: "{size} في النطاق",
  clearFilter: "مسح عامل التصفية",
  tooltip: {
    zero: "{label} · لا توجد ملفات · {size}",
    one: "{label} · ملف واحد · {size}",
    two: "{label} · ملفان · {size}",
    few: "{label} · {count} ملفات · {size}",
    many: "{label} · {count} ملفًا · {size}",
    other: "{label} · {count} ملف · {size}",
  },
  groups: {
    photos: "الصور",
    videos: "مقاطع الفيديو",
    audio: "الصوت",
    packages: "الحزم",
    executables: "الملفات التنفيذية",
    documents: "المستندات",
    caches: "ذاكرة التخزين المؤقت / السجلات",
    others: "أخرى",
  },
};

export default fileTypes;
