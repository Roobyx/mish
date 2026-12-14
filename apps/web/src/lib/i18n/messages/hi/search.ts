import type { Translation } from "../../translate.js";
import type en from "../en/search.js";

const search: Translation<typeof en> = {
  name: "नाम",
  namePlaceholder: "इसमें शामिल है…",
  extension: "एक्सटेंशन",
  kind: "प्रकार",
  any: "कोई भी",
  kinds: {
    file: "फ़ाइल",
    directory: "फ़ोल्डर",
    symlink: "सिमलिंक",
    special: "विशेष",
  },
  minBytes: "न्यूनतम बाइट",
  maxBytes: "अधिकतम बाइट",
  search: "खोजें",
  searching: "खोजा जा रहा है",
  searchingEllipsis: "खोजा जा रहा है…",
  noMatches: "कोई मिलान नहीं।",
  allocated: "आवंटित",
  apparent: "प्रकट",
};

export default search;
