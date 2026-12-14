import type { Translation } from "../../translate.js";
import type en from "../en/fileTypes.js";

const fileTypes: Translation<typeof en> = {
  title: "Principaux types de fichiers",
  inScope: "{size} dans la portée",
  clearFilter: "Effacer le filtre",
  tooltip: {
    one: "{label} · {count} fichier · {size}",
    many: "{label} · {count} fichiers · {size}",
    other: "{label} · {count} fichiers · {size}",
  },
  groups: {
    photos: "Photos",
    videos: "Vidéos",
    audio: "Audio",
    packages: "Paquets",
    executables: "Exécutables",
    documents: "Documents",
    caches: "Caches / journaux",
    others: "Autres",
  },
};

export default fileTypes;
