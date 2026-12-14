import type { Translation } from "../../translate.js";
import type en from "../en/duplicates.js";

const duplicates: Translation<typeof en> = {
  matchMode: "重複の判定方法",
  modes: {
    nameSize: "名前+サイズ",
    nameSizeMtime: "名前+サイズ+更新日時",
  },
  scanningFor: "重複を検索中",
  scanning: "スキャン中…",
  scanningLong: "重複を検索中…",
  summary: {
    other: "{count}グループ · {wasted} の無駄",
  },
  empty: "このスコープに重複ファイルは見つかりませんでした。",
  count: "{count}×",
  wasted: "{size} の無駄",
  copyPath: "パスをコピー",
  copiedPath: "パスをコピーしました",
  copy: "コピー",
  copied: "コピーしました",
};

export default duplicates;
