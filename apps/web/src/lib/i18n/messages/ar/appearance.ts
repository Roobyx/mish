import type { Translation } from "../../translate.js";
import type en from "../en/appearance.js";

const appearance: Translation<typeof en> = {
  colourTheme: "سمة الألوان",
  layout: "التخطيط",
  themes: {
    obsidian: "أسطح شبه سوداء مع لمسة فيروزية.",
    midnight: "أسطح كحلية داكنة مع لمسة زرقاء باردة.",
    nord: "رمادي مزرق قطبي هادئ مع لمسات صقيعية.",
    amber: "فحمي دافئ مع لمسة ذهبية.",
    paper: "سمة فاتحة دافئة مع لمسة برتقالية محروقة.",
    terminal: "أسود أحادي اللون مع أخضر فوسفوري.",
  },
  layouts: {
    floating: {
      name: "عائم",
      description: "لوحة منقطة وبطاقات مستديرة الحواف وشريط جانبي متدرج.",
    },
    classic: {
      name: "كلاسيكي",
      description: "مساحة عمل ممتدة من الحافة إلى الحافة مع ألواح مسطحة.",
    },
  },
};

export default appearance;
