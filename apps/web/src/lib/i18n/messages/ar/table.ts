import type { Translation } from "../../translate.js";
import type en from "../en/table.js";

const table: Translation<typeof en> = {
  name: "الاسم",
  allocated: "المخصص",
  apparent: "الظاهري",
  items: "العناصر",
  loadingFolders: "جارٍ تحميل المجلدات",
  loadingFolder: "جارٍ تحميل المجلد",
  loadingCount: {
    zero: "جارٍ تحميل المجلدات…",
    one: "جارٍ تحميل مجلد واحد…",
    two: "جارٍ تحميل مجلدين…",
    few: "جارٍ تحميل {count} مجلدات…",
    many: "جارٍ تحميل {count} مجلدًا…",
    other: "جارٍ تحميل {count} مجلد…",
  },
  collapse: "طي",
  expand: "توسيع",
  docker: "docker",
  error: "خطأ",
  noSnapshot: "حدد لقطة لعرض شجرتها.",
  empty: "لا توجد عناصر في هذه اللقطة.",
};

export default table;
