import type { Translation } from "../../translate.js";
import type en from "../en/schedules.js";

const schedules: Translation<typeof en> = {
  roots: "Startpfade",
  cron: "Cron",
  enabled: "Aktiviert",
  add: "Hinzufügen",
  adding: "Wird hinzugefügt…",
  help: "Cron-Format: Minute Stunde Monatstag Monat Wochentag (5 Felder).",
  example: "Beispiel: {cron} = täglich um 03:00 Uhr.",
  needRoot: "Geben Sie mindestens einen Startpfad ein.",
  cronFields: "Der Cron-Ausdruck muss genau 5 Felder haben.",
  refreshing: "Zeitpläne werden aktualisiert",
  refreshingEllipsis: "Zeitpläne werden aktualisiert…",
  loading: "Zeitpläne werden geladen",
  loadingEllipsis: "Zeitpläne werden geladen…",
  empty: "Keine Zeitpläne eingerichtet.",
  statusEnabled: "aktiviert",
  statusDisabled: "deaktiviert",
  next: "nächster: {time}",
  last: "letzter: {time}",
  lastWithScan: "letzter: {time} · {scanId}",
};

export default schedules;
