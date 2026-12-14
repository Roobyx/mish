import type { Translation } from "../../translate.js";
import type en from "../en/scanState.js";

const scanState: Translation<typeof en> = {
  queued: "待機中",
  running: "実行中",
  completed: "完了",
  failed: "失敗",
  cancelled: "キャンセル済み",
};

export default scanState;
