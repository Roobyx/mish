import type { Translation } from "../../translate.js";
import type en from "../en/duplicates.js";

const duplicates: Translation<typeof en> = {
  matchMode: "Mode de détection des doublons",
  modes: {
    nameSize: "nom+taille",
    nameSizeMtime: "nom+taille+date de modif.",
  },
  scanningFor: "Recherche des doublons",
  scanning: "Analyse…",
  scanningLong: "Recherche des doublons…",
  summary: {
    one: "{count} groupe · {wasted} gaspillés",
    many: "{count} groupes · {wasted} gaspillés",
    other: "{count} groupes · {wasted} gaspillés",
  },
  empty: "Aucun fichier en double trouvé dans cette portée.",
  count: "{count}×",
  wasted: "{size} gaspillés",
  copyPath: "Copier le chemin",
  copiedPath: "Chemin copié",
  copy: "Copier",
  copied: "Copié",
};

export default duplicates;
