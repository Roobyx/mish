import type { Translation } from "../../translate.js";
import type en from "../en/duplicates.js";

const duplicates: Translation<typeof en> = {
  matchMode: "Modo de coincidencia de duplicados",
  modes: {
    nameSize: "nombre+tamaño",
    nameSizeMtime: "nombre+tamaño+mtime",
  },
  scanningFor: "Buscando duplicados",
  scanning: "Buscando…",
  scanningLong: "Buscando duplicados…",
  summary: {
    one: "{count} grupo · {wasted} desperdiciados",
    many: "{count} grupos · {wasted} desperdiciados",
    other: "{count} grupos · {wasted} desperdiciados",
  },
  empty: "No se encontraron archivos duplicados en este ámbito.",
  count: "{count}×",
  wasted: "{size} desperdiciados",
  copyPath: "Copiar ruta",
  copiedPath: "Ruta copiada",
  copy: "Copiar",
  copied: "Copiado",
};

export default duplicates;
