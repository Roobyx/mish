import type { Translation } from "../../translate.js";
import type en from "../en/auth.js";

const auth: Translation<typeof en> = {
  connecting: "mish سے منسلک ہو رہا ہے…",
  tokenRequired: "اس سرور کے لیے رسائی ٹوکن درکار ہے۔",
  token: "ٹوکن",
  rejected: "یہ ٹوکن مسترد کر دیا گیا۔",
  checking: "جانچ ہو رہی ہے…",
  unlock: "ان لاک کریں",
};

export default auth;
