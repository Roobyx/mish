import type { Translation } from "../../translate.js";
import type en from "../en/fileTypes.js";

const fileTypes: Translation<typeof en> = {
  title: "প্রধান ফাইলের ধরন",
  inScope: "পরিসরে {size}",
  clearFilter: "ফিল্টার সরান",
  tooltip: {
    one: "{label} · {count}টি ফাইল · {size}",
    other: "{label} · {count}টি ফাইল · {size}",
  },
  groups: {
    photos: "ছবি",
    videos: "ভিডিও",
    audio: "অডিও",
    packages: "প্যাকেজ",
    executables: "এক্সিকিউটেবল",
    documents: "ডকুমেন্ট",
    caches: "ক্যাশ / লগ",
    others: "অন্যান্য",
  },
};

export default fileTypes;
