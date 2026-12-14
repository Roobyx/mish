import type { Translation } from "../../translate.js";
import type en from "../en/schedules.js";

const schedules: Translation<typeof en> = {
  roots: "روٹس",
  cron: "Cron",
  enabled: "فعال",
  add: "شامل کریں",
  adding: "شامل کیا جا رہا ہے…",
  help: "Cron فارمیٹ: منٹ گھنٹہ مہینے-کا-دن مہینہ ہفتے-کا-دن (5 فیلڈز)۔",
  example: "مثال: {cron} = روزانہ 03:00 بجے۔",
  needRoot: "کم از کم ایک روٹ پاتھ درج کریں۔",
  cronFields: "Cron میں بالکل 5 فیلڈز ہونی چاہئیں۔",
  refreshing: "شیڈولز ریفریش ہو رہے ہیں",
  refreshingEllipsis: "شیڈولز ریفریش ہو رہے ہیں…",
  loading: "شیڈولز لوڈ ہو رہے ہیں",
  loadingEllipsis: "شیڈولز لوڈ ہو رہے ہیں…",
  empty: "کوئی شیڈول کنفیگر نہیں ہے۔",
  statusEnabled: "فعال",
  statusDisabled: "غیر فعال",
  next: "اگلا: {time}",
  last: "آخری: {time}",
  lastWithScan: "آخری: {time} · {scanId}",
};

export default schedules;
