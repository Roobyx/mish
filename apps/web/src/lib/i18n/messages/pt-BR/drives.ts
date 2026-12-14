import type { Translation } from "../../translate.js";
import type en from "../en/drives.js";

const drives: Translation<typeof en> = {
  reading: "Lendo os sistemas de arquivos do host",
  readingEllipsis: "Lendo os sistemas de arquivos do host…",
  noFilesystems:
    "Nenhum sistema de arquivos do host está visível em {path}. Monte uma unidade ali como somente leitura e recarregue.",
  mountedUnder: {
    one: "{count} sistema de arquivos montado como somente leitura em {path}",
    many: "{count} sistemas de arquivos montados como somente leitura em {path}",
    other: "{count} sistemas de arquivos montados como somente leitura em {path}",
  },
  refresh: "Atualizar",
  coreUnreachable: "Núcleo inacessível ({reason}) — apenas a raiz configurada é listada.",
  systemMount: "Ponto de montagem do sistema",
  temperatureHint: "Temperatura informada pelo sensor hwmon do host",
  cardTabs: "Detalhes de {name}",
  tabs: {
    usage: "Uso",
    details: "Detalhes",
  },
  usedAria: "{percent} usado",
  freeOf: "{free} livres de {total}",
  usedPercent: "{used} usados · {percent}",
  capacityUnavailable: "Capacidade indisponível",
  noFsStats: "o host não informa estatísticas do sistema de arquivos para esta montagem",
  ioCumulative: "Os contadores de I/O são cumulativos desde a inicialização.",
  noCounters: "Nenhum contador de hardware é exposto para esta montagem.",
  scannedAgo: "{size} varridos · {ago}",
  neverScanned: "nunca varrido",
  scan: "Varrer",
  rescan: "Varrer novamente",
  scanning: "Varrendo…",
  facts: {
    model: "Modelo",
    serial: "Número de série",
    device: "Dispositivo",
    backedBy: "Baseado em",
    type: "Tipo",
    bus: "Barramento",
    filesystem: "Sistema de arquivos",
    blockSize: "Tamanho do bloco",
    inodes: "Inodes",
    read: "Lido",
    written: "Gravado",
    busy: "Ocupado",
    inFlight: "Em andamento",
  },
  kinds: {
    hdd: "HDD",
    ssd: "SSD",
  },
  inodesValue: "{used} de {total} ({percent})",
  ioValue: {
    one: "{size} · {ops} operação",
    many: "{size} · {ops} operações",
    other: "{size} · {ops} operações",
  },
  busySinceBoot: "{percent} desde a inicialização",
  stats: {
    summary: "{free} livres de {total} · {percent} usado",
    detail: "{path} ({containerPath}) · {used} usados · {free} livres de {total}",
  },
  mounts: {
    absoluteRoot: "Raiz absoluta",
  },
};

export default drives;
