import type { Translation } from "../../translate.js";
import type en from "../en/settings.js";

const settings: Translation<typeof en> = {
  intro: "Status do sistema e gerenciamento de instantâneos.",
  runtime: {
    title: "Status do sistema",
    status: "status",
    apiServer: "Servidor de API",
    unreachable: "inacessível",
    connecting: "conectando…",
    protocolUptime: "protocolo v{protocol} · tempo ativo {uptime}",
    waitingHealth: "Aguardando a primeira resposta de integridade.",
    scanCore: "Núcleo de varredura",
    connected: "conectado",
    idle: "ocioso",
    unknown: "desconhecido",
    noHealth: "Ainda não há informações de integridade.",
    access: "Acesso",
    readOnly: "somente leitura",
    privacy: "Sem telemetria · os instantâneos ficam neste host.",
  },
  appearance: {
    title: "Aparência",
    storedHere: "armazenada neste navegador",
  },
  manage: {
    title: "Gerenciamento de varreduras",
    selectAll: "Selecionar tudo",
    exportCsv: "Exportar CSV",
    exportCsvHint: "Selecione exatamente um instantâneo concluído para exportá-lo como CSV",
    gc: "GC · manter 3",
    gcHint: "Excluir todos os instantâneos, exceto os 3 mais recentes",
    empty:
      "Ainda não há instantâneos. Inicie um com <strong>+ Nova varredura</strong> no cabeçalho.",
    select: "Selecionar",
    selectRoot: "Selecionar {root}",
    root: "Raiz",
    state: "Estado",
    time: "Hora",
    size: "Tamanho",
    items: "Itens",
    actions: "Ações",
    filesDirs: "{files} · {dirs}",
    exportAsCsv: "Exportar como CSV",
    exportRootAsCsv: "Exportar {root} como CSV",
    exported: "{root} exportado como CSV",
    deleted: {
      one: "{count} instantâneo excluído.",
      many: "{count} instantâneos excluídos.",
      other: "{count} instantâneos excluídos.",
    },
    gcRemoved: {
      one: "A coleta de lixo removeu {count} instantâneo.",
      many: "A coleta de lixo removeu {count} instantâneos.",
      other: "A coleta de lixo removeu {count} instantâneos.",
    },
    hint: "Excluir um instantâneo remove seu índice e seus manifestos. Os arquivos varridos nunca são modificados.",
    completedAvailable: {
      one: "{count} instantâneo concluído disponível.",
      many: "{count} instantâneos concluídos disponíveis.",
      other: "{count} instantâneos concluídos disponíveis.",
    },
  },
  confirmDelete: {
    title: "Excluir instantâneos",
    subtitle: "Os arquivos varridos nunca são alterados.",
    body: {
      one: "Excluir {count} instantâneo? O índice e os manifestos são removidos do diretório de dados.",
      many: "Excluir {count} instantâneos? Os índices e os manifestos são removidos do diretório de dados.",
      other:
        "Excluir {count} instantâneos? Os índices e os manifestos são removidos do diretório de dados.",
    },
    deleting: "Excluindo…",
  },
  confirmGc: {
    title: "Coleta de lixo",
    subtitle: "Manter os 3 instantâneos mais recentes.",
    body: "Excluir todos os instantâneos, exceto os 3 mais recentes? Os arquivos varridos nunca são alterados.",
    collecting: "Coletando…",
    run: "Executar GC",
  },
  language: {
    hint: "Detectado pelo navegador até que você escolha um.",
  },
  uptime: {
    minutes: "{m} min",
    hoursMinutes: "{h} h {m} min",
    daysHours: "{d} d {h} h",
  },
};

export default settings;
