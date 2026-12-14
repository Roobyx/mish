import type { Translation } from "../../translate.js";
import type en from "../en/common.js";

const common: Translation<typeof en> = {
  language: "Langue",
  never: "jamais",
  justNow: "à l’instant",
  cancel: "Annuler",
  delete: "Supprimer",
  open: "Ouvrir",
  close: "Fermer",
  closeDialog: "Fermer la boîte de dialogue",
  howToFix: "Comment corriger",
  selected: {
    one: "{count} sélectionné",
    many: "{count} sélectionnés",
    other: "{count} sélectionnés",
  },
  files: { one: "{count} fichier", many: "{count} fichiers", other: "{count} fichiers" },
  dirs: { one: "{count} dossier", many: "{count} dossiers", other: "{count} dossiers" },
  items: { one: "{count} élément", many: "{count} éléments", other: "{count} éléments" },
  snapshots: {
    one: "{count} instantané",
    many: "{count} instantanés",
    other: "{count} instantanés",
  },
};

export default common;
