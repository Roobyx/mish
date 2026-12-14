import type { Translation } from "../../translate.js";
import type en from "../en/common.js";

const common: Translation<typeof en> = {
  language: "言語",
  never: "なし",
  justNow: "たった今",
  cancel: "キャンセル",
  delete: "削除",
  open: "開く",
  close: "閉じる",
  closeDialog: "ダイアログを閉じる",
  howToFix: "対処方法",
  selected: { other: "{count}件選択" },
  files: { other: "{count}個のファイル" },
  dirs: { other: "{count}個のフォルダー" },
  items: { other: "{count}項目" },
  snapshots: { other: "{count}個のスナップショット" },
};

export default common;
