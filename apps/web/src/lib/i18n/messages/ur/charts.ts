import type { Translation } from "../../translate.js";
import type en from "../en/charts.js";

const charts: Translation<typeof en> = {
  kinds: {
    file: "فائل",
    directory: "فولڈر",
    symlink: "سِم لنک",
    special: "خاص",
  },
  loading: "لوڈ ہو رہا ہے",
  logo: "Mish لوگو",
  nodeSummary: "{name}، {kind}، {size}",
  nodeTitle: "{name} · {kind} · {size}",
  kindSize: "{kind} · {size}",
  kindSizeShare: "{kind} · {size} · {share}",
  treemap: {
    label: "ڈسک کے استعمال کا ٹری میپ",
  },
  sunburst: {
    label: "ڈسک کے استعمال کا سن برسٹ چارٹ",
  },
  icicle: {
    label: "ڈسک کے استعمال کا آئسیکل چارٹ",
  },
  bubble: {
    label: "ڈسک کے استعمال کا ببل چارٹ",
  },
  bars: {
    metric: "پیمانہ",
    allocated: "مختص",
    apparent: "ظاہری",
  },
  histogram: {
    label: "سائز ہسٹوگرام",
    tooltip: {
      one: "{label}: {size} · {count} آئٹم",
      other: "{label}: {size} · {count} آئٹمز",
    },
  },
  heatmap: {
    cellTitle: {
      one: "{age} · {sizeBucket} · {count} فائل · {size}",
      other: "{age} · {sizeBucket} · {count} فائلیں · {size}",
    },
    less: "کم",
    more: "زیادہ (بائٹس)",
  },
  buckets: {
    noExtension: "(کوئی نہیں)",
    age: {
      lt1d: "<1 دن",
      lt7d: "<7 دن",
      lt30d: "<30 دن",
      lt90d: "<90 دن",
      lt1y: "<1 سال",
      lt3y: "<3 سال",
      gt3y: ">3 سال",
    },
  },
};

export default charts;
