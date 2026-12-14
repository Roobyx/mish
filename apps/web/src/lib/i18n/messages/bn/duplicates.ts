import type { Translation } from "../../translate.js";
import type en from "../en/duplicates.js";

const duplicates: Translation<typeof en> = {
  matchMode: "ডুপ্লিকেট মেলানোর মোড",
  modes: {
    nameSize: "নাম+আকার",
    nameSizeMtime: "নাম+আকার+mtime",
  },
  scanningFor: "ডুপ্লিকেট খোঁজা হচ্ছে",
  scanning: "স্ক্যান হচ্ছে…",
  scanningLong: "ডুপ্লিকেট খোঁজা হচ্ছে…",
  summary: {
    one: "{count}টি গ্রুপ · {wasted} নষ্ট",
    other: "{count}টি গ্রুপ · {wasted} নষ্ট",
  },
  empty: "এই পরিসরে কোনো ডুপ্লিকেট ফাইল পাওয়া যায়নি।",
  count: "{count}×",
  wasted: "{size} নষ্ট",
  copyPath: "পাথ কপি করুন",
  copiedPath: "পাথ কপি হয়েছে",
  copy: "কপি করুন",
  copied: "কপি হয়েছে",
};

export default duplicates;
