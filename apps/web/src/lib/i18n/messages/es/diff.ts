import type { Translation } from "../../translate.js";
import type en from "../en/diff.js";

const diff: Translation<typeof en> = {
  baseline: "Referencia",
  baselineScan: "Escaneo de referencia",
  selectBaseline: "Seleccionar referencia",
  comparingSnapshots: "Comparando instantáneas",
  comparing: "Comparando…",
  noCandidates: "No hay otros escaneos completados con los que comparar.",
  pickBaseline: "Seleccione un escaneo de referencia para comparar.",
  before: "Antes",
  after: "Después",
  delta: "Δ",
  added: "Agregado",
  removed: "Eliminado",
  sections: {
    grown: "Aumentaron",
    shrunk: "Disminuyeron",
    added: "Agregados",
    removed: "Eliminados",
  },
  none: "Ninguno.",
  path: "Ruta",
  size: "Tamaño",
  showingFirst: "Se muestran los primeros {shown} de {total}.",
};

export default diff;
