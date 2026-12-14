import type { Translation } from "../../translate.js";
import type en from "../en/charts.js";

const charts: Translation<typeof en> = {
  kinds: {
    file: "ملف",
    directory: "مجلد",
    symlink: "رابط رمزي",
    special: "خاص",
  },
  loading: "جارٍ التحميل",
  logo: "شعار Mish",
  nodeSummary: "{name}، {kind}، {size}",
  nodeTitle: "{name} · {kind} · {size}",
  kindSize: "{kind} · {size}",
  kindSizeShare: "{kind} · {size} · {share}",
  treemap: {
    label: "خريطة شجرية لاستخدام القرص",
  },
  sunburst: {
    label: "مخطط شمسي لاستخدام القرص",
  },
  icicle: {
    label: "مخطط جليدي لاستخدام القرص",
  },
  bubble: {
    label: "مخطط فقاعي لاستخدام القرص",
  },
  bars: {
    metric: "المقياس",
    allocated: "المخصص",
    apparent: "الظاهري",
  },
  histogram: {
    label: "مدرج تكراري للأحجام",
    tooltip: {
      zero: "{label}: {size} · لا توجد عناصر",
      one: "{label}: {size} · عنصر واحد",
      two: "{label}: {size} · عنصران",
      few: "{label}: {size} · {count} عناصر",
      many: "{label}: {size} · {count} عنصرًا",
      other: "{label}: {size} · {count} عنصر",
    },
  },
  heatmap: {
    cellTitle: {
      zero: "{age} · {sizeBucket} · لا توجد ملفات · {size}",
      one: "{age} · {sizeBucket} · ملف واحد · {size}",
      two: "{age} · {sizeBucket} · ملفان · {size}",
      few: "{age} · {sizeBucket} · {count} ملفات · {size}",
      many: "{age} · {sizeBucket} · {count} ملفًا · {size}",
      other: "{age} · {sizeBucket} · {count} ملف · {size}",
    },
    less: "أقل",
    more: "أكثر (بالبايت)",
  },
  buckets: {
    noExtension: "(بلا)",
    age: {
      lt1d: "<يوم",
      lt7d: "<7 أيام",
      lt30d: "<30 يومًا",
      lt90d: "<90 يومًا",
      lt1y: "<سنة",
      lt3y: "<3 سنوات",
      gt3y: ">3 سنوات",
    },
  },
};

export default charts;
