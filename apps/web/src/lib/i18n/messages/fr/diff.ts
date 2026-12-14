import type { Translation } from "../../translate.js";
import type en from "../en/diff.js";

const diff: Translation<typeof en> = {
  baseline: "Référence",
  baselineScan: "Analyse de référence",
  selectBaseline: "Choisir une référence",
  comparingSnapshots: "Comparaison des instantanés",
  comparing: "Comparaison…",
  noCandidates: "Aucune autre analyse terminée à comparer.",
  pickBaseline: "Sélectionnez une analyse de référence à comparer.",
  before: "Avant",
  after: "Après",
  delta: "Δ",
  added: "Ajouté",
  removed: "Supprimé",
  sections: {
    grown: "Augmenté",
    shrunk: "Réduit",
    added: "Ajouté",
    removed: "Supprimé",
  },
  none: "Aucun.",
  path: "Chemin",
  size: "Taille",
  showingFirst: "Affichage des {shown} premiers sur {total}.",
};

export default diff;
