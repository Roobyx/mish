import type { Translation } from "../../translate.js";
import type en from "../en/fileTypes.js";

const fileTypes: Translation<typeof en> = {
  title: "主なファイルの種類",
  inScope: "スコープ内 {size}",
  clearFilter: "フィルターをクリア",
  tooltip: {
    other: "{label} · {count}個のファイル · {size}",
  },
  groups: {
    photos: "写真",
    videos: "動画",
    audio: "オーディオ",
    packages: "パッケージ",
    executables: "実行ファイル",
    documents: "ドキュメント",
    caches: "キャッシュ/ログ",
    others: "その他",
  },
};

export default fileTypes;
