import type { Translation } from "../../translate.js";
import type en from "../en/search.js";

const search: Translation<typeof en> = {
  name: "Nombre",
  namePlaceholder: "contiene…",
  extension: "Extensión",
  kind: "Tipo",
  any: "cualquiera",
  kinds: {
    file: "archivo",
    directory: "carpeta",
    symlink: "enlace simbólico",
    special: "especial",
  },
  minBytes: "Bytes mín.",
  maxBytes: "Bytes máx.",
  search: "Buscar",
  searching: "Buscando",
  searchingEllipsis: "Buscando…",
  noMatches: "No hay coincidencias.",
  allocated: "Asignado",
  apparent: "Aparente",
};

export default search;
