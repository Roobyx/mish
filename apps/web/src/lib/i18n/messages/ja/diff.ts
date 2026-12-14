import type { Translation } from "../../translate.js";
import type en from "../en/diff.js";

const diff: Translation<typeof en> = {
  baseline: "ベースライン",
  baselineScan: "ベースラインのスキャン",
  selectBaseline: "ベースラインを選択",
  comparingSnapshots: "スナップショットを比較中",
  comparing: "比較中…",
  noCandidates: "比較できる完了済みのスキャンがほかにありません。",
  pickBaseline: "比較するベースラインのスキャンを選択してください。",
  before: "変更前",
  after: "変更後",
  delta: "Δ",
  added: "追加",
  removed: "削除",
  sections: {
    grown: "増加",
    shrunk: "減少",
    added: "追加",
    removed: "削除",
  },
  none: "なし。",
  path: "パス",
  size: "サイズ",
  showingFirst: "{total}件中、先頭の{shown}件を表示しています。",
};

export default diff;
