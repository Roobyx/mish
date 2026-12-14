import type { Translation } from "../../translate.js";
import type en from "../en/launcher.js";

const launcher: Translation<typeof en> = {
  hint: "El sistema de archivos del host está montado en solo lectura en {path}. Elija una unidad o un montaje, o escriba una o varias rutas (una por línea o separadas por comas). Los escaneos son de solo lectura.",
  mountsLegend: "Unidad / montaje en el host",
  unknownFs: "sistema de archivos desconocido",
  systemMount: "Punto de montaje del sistema",
  selected: "Seleccionado",
  rootPaths: "Rutas raíz",
  scan: "Escanear",
  scanning: "Escaneando…",
  crossFs:
    "Incluir otros sistemas de archivos montados (de lo contrario, se detiene en los límites de montaje)",
  exclude: "Excluir rutas (globs, uno por línea o separados por comas)",
  starting: "Iniciando el escaneo",
  startingEllipsis: "Iniciando el escaneo…",
  needRoot: "Escriba al menos una ruta raíz.",
};

export default launcher;
