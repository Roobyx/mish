import type { Translation } from "../../translate.js";
import type en from "../en/settings.js";

const settings: Translation<typeof en> = {
  intro: "Estado del sistema y administración de instantáneas.",
  runtime: {
    title: "Estado del sistema",
    status: "estado",
    apiServer: "Servidor de API",
    unreachable: "inaccesible",
    connecting: "conectando…",
    protocolUptime: "protocolo v{protocol} · tiempo activo {uptime}",
    waitingHealth: "Esperando la primera respuesta de estado.",
    scanCore: "Núcleo de escaneo",
    connected: "conectado",
    idle: "inactivo",
    unknown: "desconocido",
    noHealth: "Todavía no hay información de estado.",
    access: "Acceso",
    readOnly: "solo lectura",
    privacy: "Sin telemetría · las instantáneas permanecen en este host.",
  },
  appearance: {
    title: "Apariencia",
    storedHere: "guardada en este navegador",
  },
  manage: {
    title: "Administración de escaneos",
    selectAll: "Seleccionar todo",
    exportCsv: "Exportar CSV",
    exportCsvHint: "Seleccione exactamente una instantánea completada para exportarla como CSV",
    gc: "GC · conservar 3",
    gcHint: "Eliminar todas las instantáneas excepto las 3 más recientes",
    empty:
      "Todavía no hay instantáneas. Inicie una con <strong>+ Nuevo escaneo</strong> en el encabezado.",
    select: "Seleccionar",
    selectRoot: "Seleccionar {root}",
    root: "Raíz",
    state: "Estado",
    time: "Hora",
    size: "Tamaño",
    items: "Elementos",
    actions: "Acciones",
    filesDirs: "{files} · {dirs}",
    exportAsCsv: "Exportar como CSV",
    exportRootAsCsv: "Exportar {root} como CSV",
    exported: "Se exportó {root} como CSV",
    deleted: {
      one: "Se eliminó {count} instantánea.",
      many: "Se eliminaron {count} instantáneas.",
      other: "Se eliminaron {count} instantáneas.",
    },
    gcRemoved: {
      one: "La recolección de elementos no utilizados quitó {count} instantánea.",
      many: "La recolección de elementos no utilizados quitó {count} instantáneas.",
      other: "La recolección de elementos no utilizados quitó {count} instantáneas.",
    },
    hint: "Al eliminar una instantánea se quitan su índice y sus manifiestos. Los archivos escaneados nunca se modifican.",
    completedAvailable: {
      one: "{count} instantánea completada disponible.",
      many: "{count} instantáneas completadas disponibles.",
      other: "{count} instantáneas completadas disponibles.",
    },
  },
  confirmDelete: {
    title: "Eliminar instantáneas",
    subtitle: "Los archivos escaneados nunca se tocan.",
    body: {
      one: "¿Eliminar {count} instantánea? El índice y los manifiestos se quitan del directorio de datos.",
      many: "¿Eliminar {count} instantáneas? Los índices y los manifiestos se quitan del directorio de datos.",
      other:
        "¿Eliminar {count} instantáneas? Los índices y los manifiestos se quitan del directorio de datos.",
    },
    deleting: "Eliminando…",
  },
  confirmGc: {
    title: "Recolección de elementos no utilizados",
    subtitle: "Conservar las 3 instantáneas más recientes.",
    body: "¿Eliminar todas las instantáneas excepto las 3 más recientes? Los archivos escaneados nunca se tocan.",
    collecting: "Recolectando…",
    run: "Ejecutar GC",
  },
  language: {
    hint: "Se detecta desde el navegador hasta que elija uno.",
  },
  uptime: {
    minutes: "{m} min",
    hoursMinutes: "{h} h {m} min",
    daysHours: "{d} d {h} h",
  },
};

export default settings;
