import type { Translation } from "../../translate.js";
import type en from "../en/duplicates.js";

const duplicates: Translation<typeof en> = {
  matchMode: "Modo de correspondência de duplicatas",
  modes: {
    nameSize: "nome+tamanho",
    nameSizeMtime: "nome+tamanho+mtime",
  },
  scanningFor: "Procurando duplicatas",
  scanning: "Procurando…",
  scanningLong: "Procurando duplicatas…",
  summary: {
    one: "{count} grupo · {wasted} desperdiçados",
    many: "{count} grupos · {wasted} desperdiçados",
    other: "{count} grupos · {wasted} desperdiçados",
  },
  empty: "Nenhum arquivo duplicado encontrado neste escopo.",
  count: "{count}×",
  wasted: "{size} desperdiçados",
  copyPath: "Copiar caminho",
  copiedPath: "Caminho copiado",
  copy: "Copiar",
  copied: "Copiado",
};

export default duplicates;
