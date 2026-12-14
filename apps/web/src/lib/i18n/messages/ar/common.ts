import type { Translation } from "../../translate.js";
import type en from "../en/common.js";

const common: Translation<typeof en> = {
  language: "اللغة",
  never: "أبدًا",
  justNow: "الآن",
  cancel: "إلغاء",
  delete: "حذف",
  open: "فتح",
  close: "إغلاق",
  closeDialog: "إغلاق مربع الحوار",
  howToFix: "طريقة الإصلاح",
  selected: {
    zero: "لم يُحدَّد أي عنصر",
    one: "تم تحديد عنصر واحد",
    two: "تم تحديد عنصرين",
    few: "تم تحديد {count} عناصر",
    many: "تم تحديد {count} عنصرًا",
    other: "تم تحديد {count} عنصر",
  },
  files: {
    zero: "لا توجد ملفات",
    one: "ملف واحد",
    two: "ملفان",
    few: "{count} ملفات",
    many: "{count} ملفًا",
    other: "{count} ملف",
  },
  dirs: {
    zero: "لا توجد مجلدات",
    one: "مجلد واحد",
    two: "مجلدان",
    few: "{count} مجلدات",
    many: "{count} مجلدًا",
    other: "{count} مجلد",
  },
  items: {
    zero: "لا توجد عناصر",
    one: "عنصر واحد",
    two: "عنصران",
    few: "{count} عناصر",
    many: "{count} عنصرًا",
    other: "{count} عنصر",
  },
  snapshots: {
    zero: "لا توجد لقطات",
    one: "لقطة واحدة",
    two: "لقطتان",
    few: "{count} لقطات",
    many: "{count} لقطةً",
    other: "{count} لقطة",
  },
};

export default common;
