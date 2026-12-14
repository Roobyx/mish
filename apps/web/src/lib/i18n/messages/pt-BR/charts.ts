import type { Translation } from "../../translate.js";
import type en from "../en/charts.js";

const charts: Translation<typeof en> = {
  kinds: {
    file: "Arquivo",
    directory: "Pasta",
    symlink: "Link simbólico",
    special: "Especial",
  },
  loading: "Carregando",
  logo: "Logotipo do Mish",
  nodeSummary: "{name}, {kind}, {size}",
  nodeTitle: "{name} · {kind} · {size}",
  kindSize: "{kind} · {size}",
  kindSizeShare: "{kind} · {size} · {share}",
  treemap: { label: "Mapa de árvore do uso do disco" },
  sunburst: { label: "Gráfico de explosão solar do uso do disco" },
  icicle: { label: "Gráfico de pingente do uso do disco" },
  bubble: { label: "Gráfico de bolhas do uso do disco" },
  bars: {
    metric: "Métrica",
    allocated: "Alocado",
    apparent: "Aparente",
  },
  histogram: {
    label: "Histograma de tamanhos",
    tooltip: {
      one: "{label}: {size} · {count} item",
      many: "{label}: {size} · {count} itens",
      other: "{label}: {size} · {count} itens",
    },
  },
  heatmap: {
    cellTitle: {
      one: "{age} · {sizeBucket} · {count} arquivo · {size}",
      many: "{age} · {sizeBucket} · {count} arquivos · {size}",
      other: "{age} · {sizeBucket} · {count} arquivos · {size}",
    },
    less: "menos",
    more: "mais (bytes)",
  },
  buckets: {
    noExtension: "(nenhuma)",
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
