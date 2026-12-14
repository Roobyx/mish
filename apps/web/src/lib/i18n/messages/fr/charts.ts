import type { Translation } from "../../translate.js";
import type en from "../en/charts.js";

const charts: Translation<typeof en> = {
  kinds: {
    file: "Fichier",
    directory: "Dossier",
    symlink: "Lien symbolique",
    special: "Spécial",
  },
  loading: "Chargement",
  logo: "Logo Mish",
  nodeSummary: "{name}, {kind}, {size}",
  nodeTitle: "{name} · {kind} · {size}",
  kindSize: "{kind} · {size}",
  kindSizeShare: "{kind} · {size} · {share}",
  treemap: { label: "Compartimentage de l’utilisation du disque" },
  sunburst: { label: "Graphique en rayons de soleil de l’utilisation du disque" },
  icicle: { label: "Graphique en stalactites de l’utilisation du disque" },
  bubble: { label: "Graphique à bulles de l’utilisation du disque" },
  bars: {
    metric: "Mesure",
    allocated: "Alloué",
    apparent: "Apparent",
  },
  histogram: {
    label: "Histogramme des tailles",
    tooltip: {
      one: "{label} : {size} · {count} élément",
      many: "{label} : {size} · {count} éléments",
      other: "{label} : {size} · {count} éléments",
    },
  },
  heatmap: {
    cellTitle: {
      one: "{age} · {sizeBucket} · {count} fichier · {size}",
      many: "{age} · {sizeBucket} · {count} fichiers · {size}",
      other: "{age} · {sizeBucket} · {count} fichiers · {size}",
    },
    less: "moins",
    more: "plus (octets)",
  },
  buckets: {
    noExtension: "(aucune)",
    age: {
      lt1d: "<1 j",
      lt7d: "<7 j",
      lt30d: "<30 j",
      lt90d: "<90 j",
      lt1y: "<1 an",
      lt3y: "<3 ans",
      gt3y: ">3 ans",
    },
  },
};

export default charts;
