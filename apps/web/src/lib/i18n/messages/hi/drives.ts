import type { Translation } from "../../translate.js";
import type en from "../en/drives.js";

const drives: Translation<typeof en> = {
  reading: "होस्ट फ़ाइल सिस्टम पढ़े जा रहे हैं",
  readingEllipsis: "होस्ट फ़ाइल सिस्टम पढ़े जा रहे हैं…",
  noFilesystems:
    "{path} पर कोई होस्ट फ़ाइल सिस्टम दिखाई नहीं दे रहा। वहाँ कोई ड्राइव रीड-ओनली माउंट करें और फिर से लोड करें।",
  mountedUnder: {
    one: "{path} के अंतर्गत {count} फ़ाइल सिस्टम रीड-ओनली माउंट है",
    other: "{path} के अंतर्गत {count} फ़ाइल सिस्टम रीड-ओनली माउंट हैं",
  },
  refresh: "रीफ़्रेश करें",
  coreUnreachable: "कोर तक पहुँच नहीं ({reason}) — केवल कॉन्फ़िगर किया गया रूट दिखाया गया है।",
  systemMount: "सिस्टम माउंट पॉइंट",
  temperatureHint: "होस्ट के hwmon सेंसर द्वारा रिपोर्ट किया गया तापमान",
  cardTabs: "{name} का विवरण",
  tabs: {
    usage: "उपयोग",
    details: "विवरण",
  },
  usedAria: "{percent} उपयोग में",
  freeOf: "{total} में से {free} खाली",
  usedPercent: "{used} उपयोग में · {percent}",
  capacityUnavailable: "क्षमता उपलब्ध नहीं",
  noFsStats: "होस्ट इस माउंट के लिए कोई फ़ाइल सिस्टम आँकड़े रिपोर्ट नहीं करता",
  ioCumulative: "I/O काउंटर बूट के बाद से संचयी हैं।",
  noCounters: "इस माउंट के लिए कोई हार्डवेयर काउंटर उपलब्ध नहीं है।",
  scannedAgo: "{size} स्कैन किया गया · {ago}",
  neverScanned: "कभी स्कैन नहीं किया गया",
  scan: "स्कैन करें",
  rescan: "फिर से स्कैन करें",
  scanning: "स्कैन हो रहा है…",
  facts: {
    model: "मॉडल",
    serial: "सीरियल",
    device: "डिवाइस",
    backedBy: "आधार",
    type: "प्रकार",
    bus: "बस",
    filesystem: "फ़ाइल सिस्टम",
    blockSize: "ब्लॉक आकार",
    inodes: "इनोड",
    read: "पढ़ा गया",
    written: "लिखा गया",
    busy: "व्यस्त",
    inFlight: "लंबित",
  },
  kinds: {
    hdd: "HDD",
    ssd: "SSD",
  },
  inodesValue: "{total} में से {used} ({percent})",
  ioValue: {
    one: "{size} · {ops} ऑप",
    other: "{size} · {ops} ऑप",
  },
  busySinceBoot: "बूट के बाद से {percent}",
  stats: {
    summary: "{total} में से {free} खाली · {percent} उपयोग में",
    detail: "{path} ({containerPath}) · {used} उपयोग में · {total} में से {free} खाली",
  },
  mounts: {
    absoluteRoot: "निरपेक्ष रूट",
  },
};

export default drives;
