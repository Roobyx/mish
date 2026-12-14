import type { Translation } from "../../translate.js";
import type en from "../en/charts.js";

const charts: Translation<typeof en> = {
  kinds: {
    file: "फ़ाइल",
    directory: "फ़ोल्डर",
    symlink: "सिमलिंक",
    special: "विशेष",
  },
  loading: "लोड हो रहा है",
  logo: "Mish लोगो",
  nodeSummary: "{name}, {kind}, {size}",
  nodeTitle: "{name} · {kind} · {size}",
  kindSize: "{kind} · {size}",
  kindSizeShare: "{kind} · {size} · {share}",
  treemap: { label: "डिस्क उपयोग का ट्रीमैप" },
  sunburst: { label: "डिस्क उपयोग का सनबर्स्ट चार्ट" },
  icicle: { label: "डिस्क उपयोग का आइसिकल चार्ट" },
  bubble: { label: "डिस्क उपयोग का बबल चार्ट" },
  bars: {
    metric: "मीट्रिक",
    allocated: "आवंटित",
    apparent: "प्रकट",
  },
  histogram: {
    label: "आकार हिस्टोग्राम",
    tooltip: {
      one: "{label}: {size} · {count} आइटम",
      other: "{label}: {size} · {count} आइटम",
    },
  },
  heatmap: {
    cellTitle: {
      one: "{age} · {sizeBucket} · {count} फ़ाइल · {size}",
      other: "{age} · {sizeBucket} · {count} फ़ाइलें · {size}",
    },
    less: "कम",
    more: "अधिक (बाइट)",
  },
  buckets: {
    noExtension: "(कोई नहीं)",
    age: {
      lt1d: "<1 दिन",
      lt7d: "<7 दिन",
      lt30d: "<30 दिन",
      lt90d: "<90 दिन",
      lt1y: "<1 वर्ष",
      lt3y: "<3 वर्ष",
      gt3y: ">3 वर्ष",
    },
  },
};

export default charts;
