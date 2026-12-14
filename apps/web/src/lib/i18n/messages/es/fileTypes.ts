import type { Translation } from "../../translate.js";
import type en from "../en/fileTypes.js";

const fileTypes: Translation<typeof en> = {
  title: "Principales tipos de archivo",
  inScope: "{size} en el ámbito",
  clearFilter: "Borrar filtro",
  tooltip: {
    one: "{label} · {count} archivo · {size}",
    many: "{label} · {count} archivos · {size}",
    other: "{label} · {count} archivos · {size}",
  },
  groups: {
    photos: "Fotos",
    videos: "Videos",
    audio: "Audio",
    packages: "Paquetes",
    executables: "Ejecutables",
    documents: "Documentos",
    caches: "Cachés / registros",
    others: "Otros",
  },
};

export default fileTypes;
