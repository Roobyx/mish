import type { Translation } from "../../translate.js";
import type en from "../en/settings.js";

const settings: Translation<typeof en> = {
  intro: "रनटाइम स्थिति और स्नैपशॉट प्रबंधन।",
  runtime: {
    title: "रनटाइम",
    status: "स्थिति",
    apiServer: "API सर्वर",
    unreachable: "पहुँच से बाहर",
    connecting: "कनेक्ट हो रहा है…",
    protocolUptime: "प्रोटोकॉल v{protocol} · अपटाइम {uptime}",
    waitingHealth: "पहले हेल्थ रिस्पॉन्स की प्रतीक्षा की जा रही है।",
    scanCore: "स्कैन कोर",
    connected: "कनेक्टेड",
    idle: "निष्क्रिय",
    unknown: "अज्ञात",
    noHealth: "अभी तक कोई हेल्थ जानकारी नहीं।",
    access: "एक्सेस",
    readOnly: "रीड-ओनली",
    privacy: "कोई टेलीमेट्री नहीं · स्नैपशॉट इसी होस्ट पर रहते हैं।",
  },
  appearance: {
    title: "रूप-रंग",
    storedHere: "इस ब्राउज़र में सहेजा गया",
  },
  manage: {
    title: "स्कैन प्रबंधन",
    selectAll: "सभी चुनें",
    exportCsv: "CSV एक्सपोर्ट करें",
    exportCsvHint: "CSV के रूप में एक्सपोर्ट करने के लिए ठीक एक पूरा हुआ स्नैपशॉट चुनें",
    gc: "GC · 3 रखें",
    gcHint: "सबसे हाल के 3 को छोड़कर सभी स्नैपशॉट हटाएँ",
    empty: "अभी तक कोई स्नैपशॉट नहीं। हेडर में <strong>+ नया स्कैन</strong> से एक शुरू करें।",
    select: "चुनें",
    selectRoot: "{root} चुनें",
    root: "रूट",
    state: "स्थिति",
    time: "समय",
    size: "आकार",
    items: "आइटम",
    actions: "कार्रवाइयाँ",
    filesDirs: "{files} · {dirs}",
    exportAsCsv: "CSV के रूप में एक्सपोर्ट करें",
    exportRootAsCsv: "{root} को CSV के रूप में एक्सपोर्ट करें",
    exported: "{root} को CSV के रूप में एक्सपोर्ट किया गया",
    deleted: { one: "{count} स्नैपशॉट हटाया गया।", other: "{count} स्नैपशॉट हटाए गए।" },
    gcRemoved: {
      one: "गार्बेज कलेक्शन ने {count} स्नैपशॉट हटाया।",
      other: "गार्बेज कलेक्शन ने {count} स्नैपशॉट हटाए।",
    },
    hint: "स्नैपशॉट हटाने से उसका इंडेक्स और मैनिफ़ेस्ट हट जाते हैं। स्कैन की गई फ़ाइलें कभी नहीं बदली जातीं।",
    completedAvailable: {
      one: "{count} पूरा हुआ स्नैपशॉट उपलब्ध है।",
      other: "{count} पूरे हुए स्नैपशॉट उपलब्ध हैं।",
    },
  },
  confirmDelete: {
    title: "स्नैपशॉट हटाएँ",
    subtitle: "स्कैन की गई फ़ाइलों को कभी छुआ नहीं जाता।",
    body: {
      one: "{count} स्नैपशॉट हटाएँ? इंडेक्स और मैनिफ़ेस्ट डेटा डायरेक्टरी से हटा दिए जाते हैं।",
      other: "{count} स्नैपशॉट हटाएँ? इंडेक्स और मैनिफ़ेस्ट डेटा डायरेक्टरी से हटा दिए जाते हैं।",
    },
    deleting: "हटाया जा रहा है…",
  },
  confirmGc: {
    title: "गार्बेज कलेक्शन",
    subtitle: "सबसे हाल के 3 स्नैपशॉट रखें।",
    body: "सबसे हाल के 3 को छोड़कर हर स्नैपशॉट हटाएँ? स्कैन की गई फ़ाइलों को कभी छुआ नहीं जाता।",
    collecting: "साफ़ किया जा रहा है…",
    run: "GC चलाएँ",
  },
  language: {
    hint: "जब तक आप कोई भाषा नहीं चुनते, यह आपके ब्राउज़र से पहचानी जाती है।",
  },
  uptime: {
    minutes: "{m} मि",
    hoursMinutes: "{h} घं {m} मि",
    daysHours: "{d} दि {h} घं",
  },
};

export default settings;
