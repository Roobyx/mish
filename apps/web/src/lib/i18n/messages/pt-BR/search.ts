import type { Translation } from "../../translate.js";
import type en from "../en/search.js";

const search: Translation<typeof en> = {
  name: "Nome",
  namePlaceholder: "contém…",
  extension: "Extensão",
  kind: "Tipo",
  any: "qualquer",
  kinds: {
    file: "arquivo",
    directory: "pasta",
    symlink: "link simbólico",
    special: "especial",
  },
  minBytes: "Bytes mín.",
  maxBytes: "Bytes máx.",
  search: "Pesquisar",
  searching: "Pesquisando",
  searchingEllipsis: "Pesquisando…",
  noMatches: "Nenhum resultado.",
  allocated: "Alocado",
  apparent: "Aparente",
};

export default search;
