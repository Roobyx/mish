import type { Translation } from "../../translate.js";
import type en from "../en/drives.js";

const drives: Translation<typeof en> = {
  reading: "Lecture des systèmes de fichiers de l’hôte",
  readingEllipsis: "Lecture des systèmes de fichiers de l’hôte…",
  noFilesystems:
    "Aucun système de fichiers de l’hôte n’est visible dans {path}. Montez-y un lecteur en lecture seule, puis rechargez.",
  mountedUnder: {
    one: "{count} système de fichiers monté en lecture seule sous {path}",
    many: "{count} systèmes de fichiers montés en lecture seule sous {path}",
    other: "{count} systèmes de fichiers montés en lecture seule sous {path}",
  },
  refresh: "Actualiser",
  coreUnreachable: "Moteur injoignable ({reason}) — seule la racine configurée est affichée.",
  systemMount: "Point de montage système",
  temperatureHint: "Température signalée par le capteur hwmon de l’hôte",
  cardTabs: "Détails de {name}",
  tabs: {
    usage: "Utilisation",
    details: "Détails",
  },
  usedAria: "{percent} utilisé",
  freeOf: "{free} libres sur {total}",
  usedPercent: "{used} utilisés · {percent}",
  capacityUnavailable: "Capacité indisponible",
  noFsStats: "l’hôte ne fournit aucune statistique de système de fichiers pour ce montage",
  ioCumulative: "Les compteurs d’E/S sont cumulés depuis le démarrage.",
  noCounters: "Aucun compteur matériel n’est disponible pour ce montage.",
  scannedAgo: "{size} analysés · {ago}",
  neverScanned: "jamais analysé",
  scan: "Analyser",
  rescan: "Réanalyser",
  scanning: "Analyse…",
  facts: {
    model: "Modèle",
    serial: "N° de série",
    device: "Périphérique",
    backedBy: "Basé sur",
    type: "Type",
    bus: "Bus",
    filesystem: "Système de fichiers",
    blockSize: "Taille de bloc",
    inodes: "Inodes",
    read: "Lus",
    written: "Écrits",
    busy: "Occupation",
    inFlight: "En cours",
  },
  kinds: {
    hdd: "HDD",
    ssd: "SSD",
  },
  inodesValue: "{used} sur {total} ({percent})",
  ioValue: {
    one: "{size} · {ops} opération",
    many: "{size} · {ops} opérations",
    other: "{size} · {ops} opérations",
  },
  busySinceBoot: "{percent} depuis le démarrage",
  stats: {
    summary: "{free} libres sur {total} · {percent} utilisés",
    detail: "{path} ({containerPath}) · {used} utilisés · {free} libres sur {total}",
  },
  mounts: {
    absoluteRoot: "Racine absolue",
  },
};

export default drives;
