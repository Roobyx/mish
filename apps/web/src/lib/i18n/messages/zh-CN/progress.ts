import type { Translation } from "../../translate.js";
import type en from "../en/progress.js";

const progress: Translation<typeof en> = {
  runningScans: "正在运行的扫描",
  scanning: "正在扫描",
  starting: "正在启动…",
};

export default progress;
