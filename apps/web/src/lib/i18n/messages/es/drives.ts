import type { Translation } from "../../translate.js";
import type en from "../en/drives.js";

const drives: Translation<typeof en> = {
  reading: "Leyendo los sistemas de archivos del host",
  readingEllipsis: "Leyendo los sistemas de archivos del host…",
  noFilesystems:
    "No hay ningún sistema de archivos del host visible en {path}. Monte allí una unidad en solo lectura y vuelva a cargar.",
  mountedUnder: {
    one: "{count} sistema de archivos montado en solo lectura en {path}",
    many: "{count} sistemas de archivos montados en solo lectura en {path}",
    other: "{count} sistemas de archivos montados en solo lectura en {path}",
  },
  refresh: "Actualizar",
  coreUnreachable: "No se puede acceder al núcleo ({reason}): solo se muestra la raíz configurada.",
  systemMount: "Punto de montaje del sistema",
  temperatureHint: "Temperatura informada por el sensor hwmon del host",
  cardTabs: "Detalles de {name}",
  tabs: {
    usage: "Uso",
    details: "Detalles",
  },
  usedAria: "{percent} usado",
  freeOf: "{free} libres de {total}",
  usedPercent: "{used} usados · {percent}",
  capacityUnavailable: "Capacidad no disponible",
  noFsStats: "el host no informa estadísticas del sistema de archivos para este montaje",
  ioCumulative: "Los contadores de I/O son acumulativos desde el arranque.",
  noCounters: "Este montaje no expone contadores de hardware.",
  scannedAgo: "{size} escaneados · {ago}",
  neverScanned: "nunca escaneado",
  scan: "Escanear",
  rescan: "Volver a escanear",
  scanning: "Escaneando…",
  facts: {
    model: "Modelo",
    serial: "Número de serie",
    device: "Dispositivo",
    backedBy: "Respaldado por",
    type: "Tipo",
    bus: "Bus",
    filesystem: "Sistema de archivos",
    blockSize: "Tamaño de bloque",
    inodes: "Inodos",
    read: "Leído",
    written: "Escrito",
    busy: "Ocupado",
    inFlight: "En curso",
  },
  kinds: {
    hdd: "HDD",
    ssd: "SSD",
  },
  inodesValue: "{used} de {total} ({percent})",
  ioValue: {
    one: "{size} · {ops} operación",
    many: "{size} · {ops} operaciones",
    other: "{size} · {ops} operaciones",
  },
  busySinceBoot: "{percent} desde el arranque",
  stats: {
    summary: "{free} libres de {total} · {percent} usado",
    detail: "{path} ({containerPath}) · {used} usados · {free} libres de {total}",
  },
  mounts: {
    absoluteRoot: "Raíz absoluta",
  },
};

export default drives;
