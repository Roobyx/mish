import type { Translation } from "../../translate.js";
import type en from "../en/auth.js";

const auth: Translation<typeof en> = {
  connecting: "mish-এর সঙ্গে সংযোগ হচ্ছে…",
  tokenRequired: "এই সার্ভারে একটি অ্যাক্সেস টোকেন প্রয়োজন।",
  token: "টোকেন",
  rejected: "টোকেনটি প্রত্যাখ্যাত হয়েছে।",
  checking: "যাচাই করা হচ্ছে…",
  unlock: "আনলক করুন",
};

export default auth;
