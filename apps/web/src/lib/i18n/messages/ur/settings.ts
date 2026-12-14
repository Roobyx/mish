import type { Translation } from "../../translate.js";
import type en from "../en/settings.js";

const settings: Translation<typeof en> = {
  intro: "رن ٹائم اسٹیٹس اور اسنیپ شاٹس کا انتظام۔",
  runtime: {
    title: "رن ٹائم",
    status: "اسٹیٹس",
    apiServer: "API سرور",
    unreachable: "رسائی ممکن نہیں",
    connecting: "منسلک ہو رہا ہے…",
    protocolUptime: "پروٹوکول v{protocol} · اپ ٹائم {uptime}",
    waitingHealth: "پہلے ہیلتھ جواب کا انتظار ہے۔",
    scanCore: "اسکین کور",
    connected: "منسلک",
    idle: "فارغ",
    unknown: "نامعلوم",
    noHealth: "ابھی تک ہیلتھ کی کوئی معلومات نہیں۔",
    access: "رسائی",
    readOnly: "صرف پڑھنے کے لیے",
    privacy: "کوئی ٹیلیمیٹری نہیں · اسنیپ شاٹس اسی ہوسٹ پر رہتے ہیں۔",
  },
  appearance: {
    title: "ظاہری شکل",
    storedHere: "اس براؤزر میں محفوظ",
  },
  manage: {
    title: "اسکینز کا انتظام",
    selectAll: "سب منتخب کریں",
    exportCsv: "CSV برآمد کریں",
    exportCsvHint: "CSV کے طور پر برآمد کرنے کے لیے بالکل ایک مکمل اسنیپ شاٹ منتخب کریں",
    gc: "GC · 3 رکھیں",
    gcHint: "سب سے حالیہ 3 کے علاوہ تمام اسنیپ شاٹس حذف کریں",
    empty: "ابھی کوئی اسنیپ شاٹ نہیں۔ ہیڈر میں <strong>+ نیا اسکین</strong> سے ایک شروع کریں۔",
    select: "منتخب کریں",
    selectRoot: "{root} منتخب کریں",
    root: "روٹ",
    state: "حالت",
    time: "وقت",
    size: "سائز",
    items: "آئٹمز",
    actions: "کارروائیاں",
    filesDirs: "{files} · {dirs}",
    exportAsCsv: "CSV کے طور پر برآمد کریں",
    exportRootAsCsv: "{root} کو CSV کے طور پر برآمد کریں",
    exported: "{root} کو CSV کے طور پر برآمد کر دیا گیا",
    deleted: {
      one: "{count} اسنیپ شاٹ حذف کر دیا گیا۔",
      other: "{count} اسنیپ شاٹس حذف کر دیے گئے۔",
    },
    gcRemoved: {
      one: "گاربیج کلیکشن نے {count} اسنیپ شاٹ ہٹا دیا۔",
      other: "گاربیج کلیکشن نے {count} اسنیپ شاٹس ہٹا دیے۔",
    },
    hint: "اسنیپ شاٹ حذف کرنے سے اس کا انڈیکس اور مینی فیسٹس ہٹ جاتے ہیں۔ اسکین شدہ فائلوں میں کبھی کوئی تبدیلی نہیں کی جاتی۔",
    completedAvailable: {
      one: "{count} مکمل اسنیپ شاٹ دستیاب ہے۔",
      other: "{count} مکمل اسنیپ شاٹس دستیاب ہیں۔",
    },
  },
  confirmDelete: {
    title: "اسنیپ شاٹس حذف کریں",
    subtitle: "اسکین شدہ فائلوں کو کبھی ہاتھ نہیں لگایا جاتا۔",
    body: {
      one: "{count} اسنیپ شاٹ حذف کریں؟ انڈیکس اور مینی فیسٹس ڈیٹا فولڈر سے ہٹا دیے جائیں گے۔",
      other: "{count} اسنیپ شاٹس حذف کریں؟ انڈیکس اور مینی فیسٹس ڈیٹا فولڈر سے ہٹا دیے جائیں گے۔",
    },
    deleting: "حذف ہو رہا ہے…",
  },
  confirmGc: {
    title: "گاربیج کلیکشن",
    subtitle: "سب سے حالیہ 3 اسنیپ شاٹس رکھیں۔",
    body: "سب سے حالیہ 3 کے علاوہ ہر اسنیپ شاٹ حذف کریں؟ اسکین شدہ فائلوں کو کبھی ہاتھ نہیں لگایا جاتا۔",
    collecting: "جمع کیا جا رہا ہے…",
    run: "GC چلائیں",
  },
  language: {
    hint: "جب تک آپ خود کوئی زبان منتخب نہ کریں، یہ آپ کے براؤزر سے معلوم کی جاتی ہے۔",
  },
  uptime: {
    minutes: "{m} منٹ",
    hoursMinutes: "{h} گھنٹے {m} منٹ",
    daysHours: "{d} دن {h} گھنٹے",
  },
};

export default settings;
