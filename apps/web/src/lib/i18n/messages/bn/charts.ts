import type { Translation } from "../../translate.js";
import type en from "../en/charts.js";

const charts: Translation<typeof en> = {
  kinds: {
    file: "ফাইল",
    directory: "ফোল্ডার",
    symlink: "সিমলিংক",
    special: "বিশেষ",
  },
  loading: "লোড হচ্ছে",
  logo: "Mish লোগো",
  nodeSummary: "{name}, {kind}, {size}",
  nodeTitle: "{name} · {kind} · {size}",
  kindSize: "{kind} · {size}",
  kindSizeShare: "{kind} · {size} · {share}",
  treemap: { label: "ডিস্ক ব্যবহারের ট্রিম্যাপ" },
  sunburst: { label: "ডিস্ক ব্যবহারের সানবার্স্ট চার্ট" },
  icicle: { label: "ডিস্ক ব্যবহারের আইসিকল চার্ট" },
  bubble: { label: "ডিস্ক ব্যবহারের বাবল চার্ট" },
  bars: {
    metric: "মেট্রিক",
    allocated: "বরাদ্দকৃত",
    apparent: "আপাত",
  },
  histogram: {
    label: "আকারের হিস্টোগ্রাম",
    tooltip: {
      one: "{label}: {size} · {count}টি আইটেম",
      other: "{label}: {size} · {count}টি আইটেম",
    },
  },
  heatmap: {
    cellTitle: {
      one: "{age} · {sizeBucket} · {count}টি ফাইল · {size}",
      other: "{age} · {sizeBucket} · {count}টি ফাইল · {size}",
    },
    less: "কম",
    more: "বেশি (বাইট)",
  },
  buckets: {
    noExtension: "(নেই)",
    age: {
      lt1d: "<১ দিন",
      lt7d: "<৭ দিন",
      lt30d: "<৩০ দিন",
      lt90d: "<৯০ দিন",
      lt1y: "<১ বছর",
      lt3y: "<৩ বছর",
      gt3y: ">৩ বছর",
    },
  },
};

export default charts;
