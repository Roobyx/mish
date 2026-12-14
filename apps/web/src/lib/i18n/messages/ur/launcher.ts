import type { Translation } from "../../translate.js";
import type en from "../en/launcher.js";

const launcher: Translation<typeof en> = {
  hint: "ہوسٹ فائل سسٹم {path} پر صرف پڑھنے کے لیے ماؤنٹ ہے۔ کوئی ڈرائیو یا ماؤنٹ منتخب کریں، یا ایک یا زیادہ پاتھس ٹائپ کریں (ہر سطر میں ایک، یا کوما سے الگ)۔ اسکینز صرف پڑھنے کے لیے ہوتے ہیں۔",
  mountsLegend: "ہوسٹ پر ڈرائیو / ماؤنٹ",
  unknownFs: "نامعلوم فائل سسٹم",
  systemMount: "سسٹم ماؤنٹ پوائنٹ",
  selected: "منتخب",
  rootPaths: "روٹ پاتھس",
  scan: "اسکین کریں",
  scanning: "اسکین ہو رہا ہے…",
  crossFs: "دیگر ماؤنٹ شدہ فائل سسٹمز بھی شامل کریں (ورنہ اسکین ماؤنٹ کی حدود پر رک جاتا ہے)",
  exclude: "پاتھس خارج کریں (globs، ہر سطر میں ایک یا کوما سے الگ)",
  starting: "اسکین شروع ہو رہا ہے",
  startingEllipsis: "اسکین شروع ہو رہا ہے…",
  needRoot: "کم از کم ایک روٹ پاتھ درج کریں۔",
};

export default launcher;
