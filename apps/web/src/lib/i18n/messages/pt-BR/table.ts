import type { Translation } from "../../translate.js";
import type en from "../en/table.js";

const table: Translation<typeof en> = {
  name: "Nome",
  allocated: "Alocado",
  apparent: "Aparente",
  items: "Itens",
  loadingFolders: "Carregando pastas",
  loadingFolder: "Carregando pasta",
  loadingCount: {
    one: "Carregando {count} pasta…",
    many: "Carregando {count} pastas…",
    other: "Carregando {count} pastas…",
  },
  collapse: "Recolher",
  expand: "Expandir",
  docker: "docker",
  error: "erro",
  noSnapshot: "Selecione um instantâneo para ver a árvore.",
  empty: "Nenhum item neste instantâneo.",
};

export default table;
