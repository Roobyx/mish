import type { Translation } from "../../translate.js";
import type en from "../en/diff.js";

const diff: Translation<typeof en> = {
  baseline: "Referência",
  baselineScan: "Varredura de referência",
  selectBaseline: "Selecionar referência",
  comparingSnapshots: "Comparando instantâneos",
  comparing: "Comparando…",
  noCandidates: "Não há outras varreduras concluídas para comparar.",
  pickBaseline: "Selecione uma varredura de referência para comparar.",
  before: "Antes",
  after: "Depois",
  delta: "Δ",
  added: "Adicionado",
  removed: "Removido",
  sections: {
    grown: "Cresceram",
    shrunk: "Diminuíram",
    added: "Adicionados",
    removed: "Removidos",
  },
  none: "Nenhum.",
  path: "Caminho",
  size: "Tamanho",
  showingFirst: "Mostrando os primeiros {shown} de {total}.",
};

export default diff;
