import type { Translation } from "../../translate.js";
import type en from "../en/drives.js";

const drives: Translation<typeof en> = {
  reading: "ہوسٹ فائل سسٹمز پڑھے جا رہے ہیں",
  readingEllipsis: "ہوسٹ فائل سسٹمز پڑھے جا رہے ہیں…",
  noFilesystems:
    "{path} پر کوئی ہوسٹ فائل سسٹم نظر نہیں آ رہا۔ وہاں کوئی ڈرائیو صرف پڑھنے کے لیے ماؤنٹ کریں اور دوبارہ لوڈ کریں۔",
  mountedUnder: {
    one: "{path} کے تحت {count} فائل سسٹم صرف پڑھنے کے لیے ماؤنٹ ہے",
    other: "{path} کے تحت {count} فائل سسٹمز صرف پڑھنے کے لیے ماؤنٹ ہیں",
  },
  refresh: "ریفریش کریں",
  coreUnreachable: "کور تک رسائی ممکن نہیں ({reason}) — صرف کنفیگر کردہ روٹ دکھایا گیا ہے۔",
  systemMount: "سسٹم ماؤنٹ پوائنٹ",
  temperatureHint: "ہوسٹ کے hwmon سینسر کا بتایا ہوا درجہ حرارت",
  cardTabs: "{name} کی تفصیلات",
  tabs: {
    usage: "استعمال",
    details: "تفصیلات",
  },
  usedAria: "{percent} استعمال شدہ",
  freeOf: "{total} میں سے {free} خالی",
  usedPercent: "{used} استعمال شدہ · {percent}",
  capacityUnavailable: "گنجائش دستیاب نہیں",
  noFsStats: "ہوسٹ اس ماؤنٹ کے فائل سسٹم کے اعداد و شمار فراہم نہیں کرتا",
  ioCumulative: "I/O کاؤنٹرز بوٹ کے بعد سے مجموعی ہیں۔",
  noCounters: "اس ماؤنٹ کے لیے کوئی ہارڈویئر کاؤنٹر دستیاب نہیں۔",
  scannedAgo: "{size} اسکین ہوا · {ago}",
  neverScanned: "کبھی اسکین نہیں ہوا",
  scan: "اسکین کریں",
  rescan: "دوبارہ اسکین کریں",
  scanning: "اسکین ہو رہا ہے…",
  facts: {
    model: "ماڈل",
    serial: "سیریل",
    device: "ڈیوائس",
    backedBy: "ماخذ",
    type: "قسم",
    bus: "بس",
    filesystem: "فائل سسٹم",
    blockSize: "بلاک سائز",
    inodes: "آئی نوڈز",
    read: "پڑھا گیا",
    written: "لکھا گیا",
    busy: "مصروف",
    inFlight: "جاری",
  },
  kinds: {
    hdd: "HDD",
    ssd: "SSD",
  },
  inodesValue: "{total} میں سے {used} ({percent})",
  ioValue: {
    one: "{size} · {ops} آپریشن",
    other: "{size} · {ops} آپریشنز",
  },
  busySinceBoot: "بوٹ کے بعد سے {percent}",
  stats: {
    summary: "{total} میں سے {free} خالی · {percent} استعمال شدہ",
    detail: "{path} ({containerPath}) · {used} استعمال شدہ · {total} میں سے {free} خالی",
  },
  mounts: {
    absoluteRoot: "مطلق روٹ",
  },
};

export default drives;
