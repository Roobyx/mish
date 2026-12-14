import type { Translation } from "../../translate.js";
import type en from "../en/schedules.js";

const schedules: Translation<typeof en> = {
  roots: "रूट",
  cron: "क्रॉन",
  enabled: "सक्षम",
  add: "जोड़ें",
  adding: "जोड़ा जा रहा है…",
  help: "क्रॉन फ़ॉर्मेट: मिनट घंटा महीने-का-दिन महीना सप्ताह-का-दिन (5 फ़ील्ड)।",
  example: "उदाहरण: {cron} = रोज़ाना 03:00 बजे।",
  needRoot: "कम से कम एक रूट पाथ दर्ज करें।",
  cronFields: "क्रॉन में ठीक 5 फ़ील्ड होने चाहिए।",
  refreshing: "शेड्यूल रीफ़्रेश हो रहे हैं",
  refreshingEllipsis: "शेड्यूल रीफ़्रेश हो रहे हैं…",
  loading: "शेड्यूल लोड हो रहे हैं",
  loadingEllipsis: "शेड्यूल लोड हो रहे हैं…",
  empty: "कोई शेड्यूल कॉन्फ़िगर नहीं है।",
  statusEnabled: "सक्षम",
  statusDisabled: "अक्षम",
  next: "अगला: {time}",
  last: "पिछला: {time}",
  lastWithScan: "पिछला: {time} · {scanId}",
};

export default schedules;
