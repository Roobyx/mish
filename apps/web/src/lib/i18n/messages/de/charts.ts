import type { Translation } from "../../translate.js";
import type en from "../en/charts.js";

const charts: Translation<typeof en> = {
  kinds: {
    file: "Datei",
    directory: "Ordner",
    symlink: "Symlink",
    special: "Spezialdatei",
  },
  loading: "Wird geladen",
  logo: "Mish-Logo",
  nodeSummary: "{name}, {kind}, {size}",
  nodeTitle: "{name} · {kind} · {size}",
  kindSize: "{kind} · {size}",
  kindSizeShare: "{kind} · {size} · {share}",
  treemap: { label: "Treemap der Speicherbelegung" },
  sunburst: { label: "Sunburst-Diagramm der Speicherbelegung" },
  icicle: { label: "Eiszapfendiagramm der Speicherbelegung" },
  bubble: { label: "Blasendiagramm der Speicherbelegung" },
  bars: {
    metric: "Messgröße",
    allocated: "Belegt",
    apparent: "Scheinbar",
  },
  histogram: {
    label: "Größenhistogramm",
    tooltip: {
      one: "{label}: {size} · {count} Element",
      other: "{label}: {size} · {count} Elemente",
    },
  },
  heatmap: {
    cellTitle: {
      one: "{age} · {sizeBucket} · {count} Datei · {size}",
      other: "{age} · {sizeBucket} · {count} Dateien · {size}",
    },
    less: "weniger",
    more: "mehr (Bytes)",
  },
  buckets: {
    noExtension: "(keine)",
    age: {
      lt1d: "<1 T",
      lt7d: "<7 T",
      lt30d: "<30 T",
      lt90d: "<90 T",
      lt1y: "<1 J",
      lt3y: "<3 J",
      gt3y: ">3 J",
    },
  },
};

export default charts;
