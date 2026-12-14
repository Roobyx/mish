import type { Translation } from "../../translate.js";
import type en from "../en/search.js";

const search: Translation<typeof en> = {
  name: "名前",
  namePlaceholder: "次を含む…",
  extension: "拡張子",
  kind: "種類",
  any: "すべて",
  kinds: {
    file: "ファイル",
    directory: "フォルダー",
    symlink: "シンボリックリンク",
    special: "特殊",
  },
  minBytes: "最小バイト数",
  maxBytes: "最大バイト数",
  search: "検索",
  searching: "検索中",
  searchingEllipsis: "検索中…",
  noMatches: "一致する項目はありません。",
  allocated: "割り当てサイズ",
  apparent: "見かけのサイズ",
};

export default search;
