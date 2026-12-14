import type { Translation } from "../../translate.js";
import type en from "../en/table.js";

const table: Translation<typeof en> = {
  name: "Nombre",
  allocated: "Asignado",
  apparent: "Aparente",
  items: "Elementos",
  loadingFolders: "Cargando carpetas",
  loadingFolder: "Cargando carpeta",
  loadingCount: {
    one: "Cargando {count} carpeta…",
    many: "Cargando {count} carpetas…",
    other: "Cargando {count} carpetas…",
  },
  collapse: "Contraer",
  expand: "Expandir",
  docker: "docker",
  error: "error",
  noSnapshot: "Seleccione una instantánea para ver su árbol.",
  empty: "No hay elementos en esta instantánea.",
};

export default table;
