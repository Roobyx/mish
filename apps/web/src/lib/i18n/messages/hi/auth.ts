import type { Translation } from "../../translate.js";
import type en from "../en/auth.js";

const auth: Translation<typeof en> = {
  connecting: "mish से कनेक्ट हो रहा है…",
  tokenRequired: "इस सर्वर के लिए एक्सेस टोकन आवश्यक है।",
  token: "टोकन",
  rejected: "वह टोकन अस्वीकार कर दिया गया।",
  checking: "जाँच हो रही है…",
  unlock: "अनलॉक करें",
};

export default auth;
