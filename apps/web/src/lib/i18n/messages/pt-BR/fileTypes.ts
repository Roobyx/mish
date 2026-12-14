import type { Translation } from "../../translate.js";
import type en from "../en/fileTypes.js";

const fileTypes: Translation<typeof en> = {
  title: "Principais tipos de arquivo",
  inScope: "{size} no escopo",
  clearFilter: "Limpar filtro",
  tooltip: {
    one: "{label} · {count} arquivo · {size}",
    many: "{label} · {count} arquivos · {size}",
    other: "{label} · {count} arquivos · {size}",
  },
  groups: {
    photos: "Fotos",
    videos: "Vídeos",
    audio: "Áudio",
    packages: "Pacotes",
    executables: "Executáveis",
    documents: "Documentos",
    caches: "Caches / logs",
    others: "Outros",
  },
};

export default fileTypes;
