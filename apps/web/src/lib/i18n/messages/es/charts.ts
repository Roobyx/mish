import type { Translation } from "../../translate.js";
import type en from "../en/charts.js";

const charts: Translation<typeof en> = {
  kinds: {
    file: "Archivo",
    directory: "Carpeta",
    symlink: "Enlace simbólico",
    special: "Especial",
  },
  loading: "Cargando",
  logo: "Logotipo de Mish",
  nodeSummary: "{name}, {kind}, {size}",
  nodeTitle: "{name} · {kind} · {size}",
  kindSize: "{kind} · {size}",
  kindSizeShare: "{kind} · {size} · {share}",
  treemap: { label: "Mapa de árbol del uso del disco" },
  sunburst: { label: "Gráfico de proyección solar del uso del disco" },
  icicle: { label: "Gráfico de carámbano del uso del disco" },
  bubble: { label: "Gráfico de burbujas del uso del disco" },
  bars: {
    metric: "Métrica",
    allocated: "Asignado",
    apparent: "Aparente",
  },
  histogram: {
    label: "Histograma de tamaños",
    tooltip: {
      one: "{label}: {size} · {count} elemento",
      many: "{label}: {size} · {count} elementos",
      other: "{label}: {size} · {count} elementos",
    },
  },
  heatmap: {
    cellTitle: {
      one: "{age} · {sizeBucket} · {count} archivo · {size}",
      many: "{age} · {sizeBucket} · {count} archivos · {size}",
      other: "{age} · {sizeBucket} · {count} archivos · {size}",
    },
    less: "menos",
    more: "más (bytes)",
  },
  buckets: {
    noExtension: "(ninguna)",
    age: {
      lt1d: "<1 d",
      lt7d: "<7 d",
      lt30d: "<30 d",
      lt90d: "<90 d",
      lt1y: "<1 a",
      lt3y: "<3 a",
      gt3y: ">3 a",
    },
  },
};

export default charts;
