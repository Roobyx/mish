import type { Translation } from "../../translate.js";
import type en from "../en/search.js";

const search: Translation<typeof en> = {
  name: "Nom",
  namePlaceholder: "contient…",
  extension: "Extension",
  kind: "Type",
  any: "tous",
  kinds: {
    file: "fichier",
    directory: "dossier",
    symlink: "lien symbolique",
    special: "spécial",
  },
  minBytes: "Octets min.",
  maxBytes: "Octets max.",
  search: "Rechercher",
  searching: "Recherche",
  searchingEllipsis: "Recherche…",
  noMatches: "Aucun résultat.",
  allocated: "Alloué",
  apparent: "Apparent",
};

export default search;
