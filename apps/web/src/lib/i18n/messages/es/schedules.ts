import type { Translation } from "../../translate.js";
import type en from "../en/schedules.js";

const schedules: Translation<typeof en> = {
  roots: "Raíces",
  cron: "Cron",
  enabled: "Habilitada",
  add: "Agregar",
  adding: "Agregando…",
  help: "Formato cron: minuto hora día-del-mes mes día-de-la-semana (5 campos).",
  example: "Ejemplo: {cron} = todos los días a las 03:00.",
  needRoot: "Escriba al menos una ruta raíz.",
  cronFields: "La expresión cron debe tener exactamente 5 campos.",
  refreshing: "Actualizando programaciones",
  refreshingEllipsis: "Actualizando programaciones…",
  loading: "Cargando programaciones",
  loadingEllipsis: "Cargando programaciones…",
  empty: "No hay programaciones configuradas.",
  statusEnabled: "habilitada",
  statusDisabled: "deshabilitada",
  next: "próxima: {time}",
  last: "última: {time}",
  lastWithScan: "última: {time} · {scanId}",
};

export default schedules;
