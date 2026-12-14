import type { Translation } from "../../translate.js";
import type en from "../en/auth.js";

const auth: Translation<typeof en> = {
  connecting: "جارٍ الاتصال بـ mish…",
  tokenRequired: "يتطلب هذا الخادم رمز وصول.",
  token: "الرمز",
  rejected: "تم رفض هذا الرمز.",
  checking: "جارٍ التحقق…",
  unlock: "فتح القفل",
};

export default auth;
