import type { Translation } from "../../translate.js";
import type en from "../en/fileTypes.js";

const fileTypes: Translation<typeof en> = {
  title: "मुख्य फ़ाइल प्रकार",
  inScope: "दायरे में {size}",
  clearFilter: "फ़िल्टर हटाएँ",
  tooltip: {
    one: "{label} · {count} फ़ाइल · {size}",
    other: "{label} · {count} फ़ाइलें · {size}",
  },
  groups: {
    photos: "फ़ोटो",
    videos: "वीडियो",
    audio: "ऑडियो",
    packages: "पैकेज",
    executables: "एक्ज़ीक्यूटेबल",
    documents: "दस्तावेज़",
    caches: "कैश / लॉग",
    others: "अन्य",
  },
};

export default fileTypes;
