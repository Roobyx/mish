import type { Translation } from "../../translate.js";
import type en from "../en/charts.js";

const charts: Translation<typeof en> = {
  kinds: {
    file: "文件",
    directory: "文件夹",
    symlink: "符号链接",
    special: "特殊文件",
  },
  loading: "正在加载",
  logo: "Mish 徽标",
  nodeSummary: "{name}，{kind}，{size}",
  nodeTitle: "{name} · {kind} · {size}",
  kindSize: "{kind} · {size}",
  kindSizeShare: "{kind} · {size} · {share}",
  treemap: { label: "磁盘使用情况矩形树图" },
  sunburst: { label: "磁盘使用情况旭日图" },
  icicle: { label: "磁盘使用情况冰柱图" },
  bubble: { label: "磁盘使用情况气泡图" },
  bars: {
    metric: "指标",
    allocated: "分配大小",
    apparent: "表观大小",
  },
  histogram: {
    label: "大小直方图",
    tooltip: {
      other: "{label}：{size} · {count} 项",
    },
  },
  heatmap: {
    cellTitle: {
      other: "{age} · {sizeBucket} · {count} 个文件 · {size}",
    },
    less: "少",
    more: "多（字节）",
  },
  buckets: {
    noExtension: "（无）",
    age: {
      lt1d: "<1 天",
      lt7d: "<7 天",
      lt30d: "<30 天",
      lt90d: "<90 天",
      lt1y: "<1 年",
      lt3y: "<3 年",
      gt3y: ">3 年",
    },
  },
};

export default charts;
