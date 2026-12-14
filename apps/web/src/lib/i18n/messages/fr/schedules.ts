import type { Translation } from "../../translate.js";
import type en from "../en/schedules.js";

const schedules: Translation<typeof en> = {
  roots: "Racines",
  cron: "Cron",
  enabled: "Activée",
  add: "Ajouter",
  adding: "Ajout…",
  help: "Format cron : minute heure jour-du-mois mois jour-de-la-semaine (5 champs).",
  example: "Exemple : {cron} = tous les jours à 03:00.",
  needRoot: "Saisissez au moins un chemin racine.",
  cronFields: "L’expression cron doit comporter exactement 5 champs.",
  refreshing: "Actualisation des planifications",
  refreshingEllipsis: "Actualisation des planifications…",
  loading: "Chargement des planifications",
  loadingEllipsis: "Chargement des planifications…",
  empty: "Aucune planification configurée.",
  statusEnabled: "activée",
  statusDisabled: "désactivée",
  next: "prochaine : {time}",
  last: "dernière : {time}",
  lastWithScan: "dernière : {time} · {scanId}",
};

export default schedules;
