import type { Translation } from "../../translate.js";
import type en from "../en/common.js";

const common: Translation<typeof en> = {
  language: "Idioma",
  never: "nunca",
  justNow: "agora mesmo",
  cancel: "Cancelar",
  delete: "Excluir",
  open: "Abrir",
  close: "Fechar",
  closeDialog: "Fechar caixa de diálogo",
  howToFix: "Como corrigir",
  selected: {
    one: "{count} selecionado",
    many: "{count} selecionados",
    other: "{count} selecionados",
  },
  files: { one: "{count} arquivo", many: "{count} arquivos", other: "{count} arquivos" },
  dirs: { one: "{count} pasta", many: "{count} pastas", other: "{count} pastas" },
  items: { one: "{count} item", many: "{count} itens", other: "{count} itens" },
  snapshots: {
    one: "{count} instantâneo",
    many: "{count} instantâneos",
    other: "{count} instantâneos",
  },
};

export default common;
