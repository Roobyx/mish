import type { Translation } from "../../translate.js";
import type en from "../en/common.js";

const common: Translation<typeof en> = {
  language: "Idioma",
  never: "nunca",
  justNow: "ahora mismo",
  cancel: "Cancelar",
  delete: "Eliminar",
  open: "Abrir",
  close: "Cerrar",
  closeDialog: "Cerrar diálogo",
  howToFix: "Cómo solucionarlo",
  selected: {
    one: "{count} seleccionado",
    many: "{count} seleccionados",
    other: "{count} seleccionados",
  },
  files: { one: "{count} archivo", many: "{count} archivos", other: "{count} archivos" },
  dirs: { one: "{count} carpeta", many: "{count} carpetas", other: "{count} carpetas" },
  items: { one: "{count} elemento", many: "{count} elementos", other: "{count} elementos" },
  snapshots: {
    one: "{count} instantánea",
    many: "{count} instantáneas",
    other: "{count} instantáneas",
  },
};

export default common;
