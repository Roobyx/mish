import type { Translation } from "../../translate.js";
import type en from "../en/progress.js";

const progress: Translation<typeof en> = {
  runningScans: "عمليات الفحص الجارية",
  scanning: "جارٍ الفحص",
  starting: "جارٍ البدء…",
};

export default progress;
