import type { Translation } from "../../translate.js";
import type en from "../en/charts.js";

const charts: Translation<typeof en> = {
  kinds: {
    file: "File",
    directory: "Folder",
    symlink: "Symlink",
    special: "Khusus",
  },
  loading: "Memuat",
  logo: "Logo Mish",
  nodeSummary: "{name}, {kind}, {size}",
  nodeTitle: "{name} · {kind} · {size}",
  kindSize: "{kind} · {size}",
  kindSizeShare: "{kind} · {size} · {share}",
  treemap: { label: "Treemap penggunaan disk" },
  sunburst: { label: "Bagan sunburst penggunaan disk" },
  icicle: { label: "Bagan icicle penggunaan disk" },
  bubble: { label: "Bagan gelembung penggunaan disk" },
  bars: {
    metric: "Metrik",
    allocated: "Dialokasikan",
    apparent: "Tampak",
  },
  histogram: {
    label: "Histogram ukuran",
    tooltip: {
      other: "{label}: {size} · {count} item",
    },
  },
  heatmap: {
    cellTitle: {
      other: "{age} · {sizeBucket} · {count} file · {size}",
    },
    less: "lebih sedikit",
    more: "lebih banyak (byte)",
  },
  buckets: {
    noExtension: "(tidak ada)",
    age: {
      lt1d: "<1 hr",
      lt7d: "<7 hr",
      lt30d: "<30 hr",
      lt90d: "<90 hr",
      lt1y: "<1 th",
      lt3y: "<3 th",
      gt3y: ">3 th",
    },
  },
};

export default charts;
