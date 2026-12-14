import type { Translation } from "../../translate.js";
import type en from "../en/launcher.js";

const launcher: Translation<typeof en> = {
  hint: "نظام ملفات المضيف مُركَّب للقراءة فقط في {path}. اختر محرك أقراص أو نقطة تركيب، أو اكتب مسارًا واحدًا أو أكثر (مسار في كل سطر، أو مفصولة بفواصل). عمليات الفحص للقراءة فقط.",
  mountsLegend: "محرك أقراص / نقطة تركيب على المضيف",
  unknownFs: "نظام ملفات غير معروف",
  systemMount: "نقطة تركيب للنظام",
  selected: "المحدد",
  rootPaths: "مسارات الجذر",
  scan: "فحص",
  scanning: "جارٍ الفحص…",
  crossFs: "تضمين أنظمة الملفات المُركَّبة الأخرى (وإلا يتوقف الفحص عند حدود نقاط التركيب)",
  exclude: "استبعاد المسارات (أنماط glob، نمط في كل سطر أو مفصولة بفواصل)",
  starting: "جارٍ بدء الفحص",
  startingEllipsis: "جارٍ بدء الفحص…",
  needRoot: "أدخل مسار جذر واحدًا على الأقل.",
};

export default launcher;
