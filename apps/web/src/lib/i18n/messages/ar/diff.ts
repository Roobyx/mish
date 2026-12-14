import type { Translation } from "../../translate.js";
import type en from "../en/diff.js";

const diff: Translation<typeof en> = {
  baseline: "الأساس",
  baselineScan: "فحص الأساس",
  selectBaseline: "اختيار الأساس",
  comparingSnapshots: "جارٍ مقارنة اللقطات",
  comparing: "جارٍ المقارنة…",
  noCandidates: "لا توجد عمليات فحص مكتملة أخرى للمقارنة بها.",
  pickBaseline: "اختر فحص أساس للمقارنة.",
  before: "قبل",
  after: "بعد",
  delta: "Δ",
  added: "المُضاف",
  removed: "المحذوف",
  sections: {
    grown: "ازداد حجمه",
    shrunk: "تقلّص حجمه",
    added: "أُضيف",
    removed: "أُزيل",
  },
  none: "لا شيء.",
  path: "المسار",
  size: "الحجم",
  showingFirst: "عرض أول {shown} من أصل {total}.",
};

export default diff;
