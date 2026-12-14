import type { Translation } from "../../translate.js";
import type en from "../en/schedules.js";

const schedules: Translation<typeof en> = {
  roots: "Raízes",
  cron: "Cron",
  enabled: "Habilitado",
  add: "Adicionar",
  adding: "Adicionando…",
  help: "Formato cron: minuto hora dia-do-mês mês dia-da-semana (5 campos).",
  example: "Exemplo: {cron} = diariamente às 03:00.",
  needRoot: "Digite pelo menos um caminho raiz.",
  cronFields: "A expressão cron deve ter exatamente 5 campos.",
  refreshing: "Atualizando agendamentos",
  refreshingEllipsis: "Atualizando agendamentos…",
  loading: "Carregando agendamentos",
  loadingEllipsis: "Carregando agendamentos…",
  empty: "Nenhum agendamento configurado.",
  statusEnabled: "habilitado",
  statusDisabled: "desabilitado",
  next: "próxima: {time}",
  last: "última: {time}",
  lastWithScan: "última: {time} · {scanId}",
};

export default schedules;
