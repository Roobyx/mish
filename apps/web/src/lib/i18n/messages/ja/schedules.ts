import type { Translation } from "../../translate.js";
import type en from "../en/schedules.js";

const schedules: Translation<typeof en> = {
  roots: "ルート",
  cron: "cron",
  enabled: "有効",
  add: "追加",
  adding: "追加中…",
  help: "cron の形式：分 時 日 月 曜日（5フィールド）。",
  example: "例：{cron} = 毎日03:00。",
  needRoot: "ルートパスを1つ以上入力してください。",
  cronFields: "cron はちょうど5フィールドである必要があります。",
  refreshing: "スケジュールを更新中",
  refreshingEllipsis: "スケジュールを更新中…",
  loading: "スケジュールを読み込み中",
  loadingEllipsis: "スケジュールを読み込み中…",
  empty: "スケジュールは構成されていません。",
  statusEnabled: "有効",
  statusDisabled: "無効",
  next: "次回：{time}",
  last: "前回：{time}",
  lastWithScan: "前回：{time} · {scanId}",
};

export default schedules;
