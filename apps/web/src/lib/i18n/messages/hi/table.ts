import type { Translation } from "../../translate.js";
import type en from "../en/table.js";

const table: Translation<typeof en> = {
  name: "नाम",
  allocated: "आवंटित",
  apparent: "प्रकट",
  items: "आइटम",
  loadingFolders: "फ़ोल्डर लोड हो रहे हैं",
  loadingFolder: "फ़ोल्डर लोड हो रहा है",
  loadingCount: { one: "{count} फ़ोल्डर लोड हो रहा है…", other: "{count} फ़ोल्डर लोड हो रहे हैं…" },
  collapse: "संक्षिप्त करें",
  expand: "विस्तृत करें",
  docker: "docker",
  error: "त्रुटि",
  noSnapshot: "ट्री देखने के लिए एक स्नैपशॉट चुनें।",
  empty: "इस स्नैपशॉट में कोई आइटम नहीं।",
};

export default table;
