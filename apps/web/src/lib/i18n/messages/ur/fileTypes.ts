import type { Translation } from "../../translate.js";
import type en from "../en/fileTypes.js";

const fileTypes: Translation<typeof en> = {
  title: "فائلوں کی اہم اقسام",
  inScope: "دائرہ کار میں {size}",
  clearFilter: "فلٹر صاف کریں",
  tooltip: {
    one: "{label} · {count} فائل · {size}",
    other: "{label} · {count} فائلیں · {size}",
  },
  groups: {
    photos: "تصاویر",
    videos: "ویڈیوز",
    audio: "آڈیو",
    packages: "پیکیجز",
    executables: "قابلِ عمل فائلیں",
    documents: "دستاویزات",
    caches: "کیش / لاگز",
    others: "دیگر",
  },
};

export default fileTypes;
