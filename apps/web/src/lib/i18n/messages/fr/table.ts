import type { Translation } from "../../translate.js";
import type en from "../en/table.js";

const table: Translation<typeof en> = {
  name: "Nom",
  allocated: "Alloué",
  apparent: "Apparent",
  items: "Éléments",
  loadingFolders: "Chargement des dossiers",
  loadingFolder: "Chargement du dossier",
  loadingCount: {
    one: "Chargement de {count} dossier…",
    many: "Chargement de {count} dossiers…",
    other: "Chargement de {count} dossiers…",
  },
  collapse: "Réduire",
  expand: "Développer",
  docker: "docker",
  error: "erreur",
  noSnapshot: "Sélectionnez un instantané pour afficher son arborescence.",
  empty: "Aucun élément dans cet instantané.",
};

export default table;
