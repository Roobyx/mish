import type { Translation } from "../../translate.js";
import type en from "../en/scanState.js";

const scanState: Translation<typeof en> = {
  queued: "في قائمة الانتظار",
  running: "قيد التشغيل",
  completed: "مكتمل",
  failed: "فشل",
  cancelled: "أُلغي",
};

export default scanState;
