import type { Translation } from "../../translate.js";
import type en from "../en/launcher.js";

const launcher: Translation<typeof en> = {
  hint: "होस्ट फ़ाइल सिस्टम {path} पर रीड-ओनली माउंट है। कोई ड्राइव या माउंट चुनें, या एक या अधिक पाथ टाइप करें (हर पंक्ति में एक, या कॉमा से अलग)। स्कैन रीड-ओनली होते हैं।",
  mountsLegend: "होस्ट पर ड्राइव / माउंट",
  unknownFs: "अज्ञात फ़ाइल सिस्टम",
  systemMount: "सिस्टम माउंट पॉइंट",
  selected: "चयनित",
  rootPaths: "रूट पाथ",
  scan: "स्कैन करें",
  scanning: "स्कैन हो रहा है…",
  crossFs: "अन्य माउंट किए गए फ़ाइल सिस्टम भी शामिल करें (अन्यथा स्कैन माउंट की सीमा पर रुक जाता है)",
  exclude: "बाहर रखे जाने वाले पाथ (ग्लोब, हर पंक्ति में एक या कॉमा से अलग)",
  starting: "स्कैन शुरू हो रहा है",
  startingEllipsis: "स्कैन शुरू हो रहा है…",
  needRoot: "कम से कम एक रूट पाथ दर्ज करें।",
};

export default launcher;
