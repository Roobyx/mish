import type { Translation } from "../../translate.js";
import type en from "../en/appearance.js";

const appearance: Translation<typeof en> = {
  colourTheme: "रंग थीम",
  layout: "लेआउट",
  themes: {
    obsidian: "टील एक्सेंट के साथ लगभग काली सतहें।",
    midnight: "ठंडे नीले एक्सेंट के साथ गहरी नेवी सतहें।",
    nord: "फ़्रॉस्ट एक्सेंट के साथ हल्का आर्कटिक नीला-धूसर।",
    amber: "सुनहरे एक्सेंट के साथ गर्म चारकोल।",
    paper: "गहरे नारंगी एक्सेंट वाली गर्म लाइट थीम।",
    terminal: "मोनोक्रोम काला और फ़ॉस्फ़र हरा।",
  },
  layouts: {
    floating: {
      name: "फ़्लोटिंग",
      description: "बिंदीदार कैनवास, गोल कोनों वाले कार्ड और ग्रेडिएंट रेल।",
    },
    classic: { name: "क्लासिक", description: "सपाट पैनलों के साथ किनारे-से-किनारे तक फैला वर्कस्पेस।" },
  },
};

export default appearance;
