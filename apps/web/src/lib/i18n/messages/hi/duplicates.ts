import type { Translation } from "../../translate.js";
import type en from "../en/duplicates.js";

const duplicates: Translation<typeof en> = {
  matchMode: "डुप्लिकेट मिलान मोड",
  modes: {
    nameSize: "नाम+आकार",
    nameSizeMtime: "नाम+आकार+mtime",
  },
  scanningFor: "डुप्लिकेट के लिए स्कैन हो रहा है",
  scanning: "स्कैन हो रहा है…",
  scanningLong: "डुप्लिकेट के लिए स्कैन हो रहा है…",
  summary: {
    one: "{count} समूह · {wasted} बर्बाद",
    other: "{count} समूह · {wasted} बर्बाद",
  },
  empty: "इस दायरे में कोई डुप्लिकेट फ़ाइल नहीं मिली।",
  count: "{count}×",
  wasted: "{size} बर्बाद",
  copyPath: "पाथ कॉपी करें",
  copiedPath: "पाथ कॉपी किया गया",
  copy: "कॉपी करें",
  copied: "कॉपी किया गया",
};

export default duplicates;
