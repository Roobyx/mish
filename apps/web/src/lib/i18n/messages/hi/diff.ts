import type { Translation } from "../../translate.js";
import type en from "../en/diff.js";

const diff: Translation<typeof en> = {
  baseline: "बेसलाइन",
  baselineScan: "बेसलाइन स्कैन",
  selectBaseline: "बेसलाइन चुनें",
  comparingSnapshots: "स्नैपशॉट की तुलना हो रही है",
  comparing: "तुलना हो रही है…",
  noCandidates: "तुलना के लिए कोई अन्य पूरा हुआ स्कैन नहीं है।",
  pickBaseline: "तुलना के लिए एक बेसलाइन स्कैन चुनें।",
  before: "पहले",
  after: "बाद में",
  delta: "Δ",
  added: "जोड़ा गया",
  removed: "हटाया गया",
  sections: {
    grown: "बढ़े",
    shrunk: "घटे",
    added: "जोड़े गए",
    removed: "हटाए गए",
  },
  none: "कोई नहीं।",
  path: "पाथ",
  size: "आकार",
  showingFirst: "{total} में से पहले {shown} दिखाए जा रहे हैं।",
};

export default diff;
