import type { Translation } from "../../translate.js";
import type en from "../en/schedules.js";

const schedules: Translation<typeof en> = {
  roots: "রুট",
  cron: "ক্রন",
  enabled: "চালু",
  add: "যোগ করুন",
  adding: "যোগ করা হচ্ছে…",
  help: "ক্রন ফরম্যাট: মিনিট ঘণ্টা মাসের-দিন মাস সপ্তাহের-দিন (৫টি ফিল্ড)।",
  example: "উদাহরণ: {cron} = প্রতিদিন ০৩:০০-এ।",
  needRoot: "অন্তত একটি রুট পাথ লিখুন।",
  cronFields: "ক্রনে ঠিক ৫টি ফিল্ড থাকতে হবে।",
  refreshing: "শিডিউল রিফ্রেশ হচ্ছে",
  refreshingEllipsis: "শিডিউল রিফ্রেশ হচ্ছে…",
  loading: "শিডিউল লোড হচ্ছে",
  loadingEllipsis: "শিডিউল লোড হচ্ছে…",
  empty: "কোনো শিডিউল কনফিগার করা নেই।",
  statusEnabled: "চালু",
  statusDisabled: "বন্ধ",
  next: "পরবর্তী: {time}",
  last: "সর্বশেষ: {time}",
  lastWithScan: "সর্বশেষ: {time} · {scanId}",
};

export default schedules;
