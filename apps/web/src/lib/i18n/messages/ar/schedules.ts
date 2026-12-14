import type { Translation } from "../../translate.js";
import type en from "../en/schedules.js";

const schedules: Translation<typeof en> = {
  roots: "الجذور",
  cron: "Cron",
  enabled: "مفعّل",
  add: "إضافة",
  adding: "جارٍ الإضافة…",
  help: "تنسيق cron: الدقيقة الساعة يوم-الشهر الشهر يوم-الأسبوع (5 حقول).",
  example: "مثال: {cron} = يوميًا عند الساعة 03:00.",
  needRoot: "أدخل مسار جذر واحدًا على الأقل.",
  cronFields: "يجب أن يحتوي cron على 5 حقول بالضبط.",
  refreshing: "جارٍ تحديث الجداول",
  refreshingEllipsis: "جارٍ تحديث الجداول…",
  loading: "جارٍ تحميل الجداول",
  loadingEllipsis: "جارٍ تحميل الجداول…",
  empty: "لا توجد جداول مُكوَّنة.",
  statusEnabled: "مفعّل",
  statusDisabled: "معطّل",
  next: "التالي: {time}",
  last: "الأخير: {time}",
  lastWithScan: "الأخير: {time} · {scanId}",
};

export default schedules;
