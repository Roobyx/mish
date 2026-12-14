import type { Translation } from "../../translate.js";
import type en from "../en/charts.js";

const charts: Translation<typeof en> = {
  kinds: {
    file: "ファイル",
    directory: "フォルダー",
    symlink: "シンボリックリンク",
    special: "特殊",
  },
  loading: "読み込み中",
  logo: "Mish のロゴ",
  nodeSummary: "{name}、{kind}、{size}",
  nodeTitle: "{name} · {kind} · {size}",
  kindSize: "{kind} · {size}",
  kindSizeShare: "{kind} · {size} · {share}",
  treemap: { label: "ディスク使用量のツリーマップ" },
  sunburst: { label: "ディスク使用量のサンバーストグラフ" },
  icicle: { label: "ディスク使用量のアイシクルグラフ" },
  bubble: { label: "ディスク使用量のバブルグラフ" },
  bars: {
    metric: "指標",
    allocated: "割り当てサイズ",
    apparent: "見かけのサイズ",
  },
  histogram: {
    label: "サイズのヒストグラム",
    tooltip: {
      other: "{label}：{size} · {count}項目",
    },
  },
  heatmap: {
    cellTitle: {
      other: "{age} · {sizeBucket} · {count}個のファイル · {size}",
    },
    less: "少",
    more: "多（バイト）",
  },
  buckets: {
    noExtension: "（なし）",
    age: {
      lt1d: "<1日",
      lt7d: "<7日",
      lt30d: "<30日",
      lt90d: "<90日",
      lt1y: "<1年",
      lt3y: "<3年",
      gt3y: ">3年",
    },
  },
};

export default charts;
