import type { Translation } from "../../translate.js";
import type en from "../en/table.js";

const table: Translation<typeof en> = {
  name: "名前",
  allocated: "割り当てサイズ",
  apparent: "見かけのサイズ",
  items: "項目数",
  loadingFolders: "フォルダーを読み込み中",
  loadingFolder: "フォルダーを読み込み中",
  loadingCount: { other: "{count}個のフォルダーを読み込み中…" },
  collapse: "折りたたむ",
  expand: "展開",
  docker: "docker",
  error: "エラー",
  noSnapshot: "ツリーを表示するにはスナップショットを選択してください。",
  empty: "このスナップショットに項目はありません。",
};

export default table;
