import type { Translation } from "../../translate.js";
import type en from "../en/progress.js";

const progress: Translation<typeof en> = {
  runningScans: "実行中のスキャン",
  scanning: "スキャン中",
  starting: "開始中…",
};

export default progress;
