import type { Translation } from "../../translate.js";
import type en from "../en/scanState.js";

const scanState: Translation<typeof en> = {
  queued: "সারিতে",
  running: "চলছে",
  completed: "সম্পন্ন",
  failed: "ব্যর্থ",
  cancelled: "বাতিল হয়েছে",
};

export default scanState;
