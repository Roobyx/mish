import type { Translation } from "../../translate.js";
import type en from "../en/scanState.js";

const scanState: Translation<typeof en> = {
  queued: "排队中",
  running: "运行中",
  completed: "已完成",
  failed: "失败",
  cancelled: "已取消",
};

export default scanState;
