import type { Translation } from "../../translate.js";
import type en from "../en/drives.js";

const drives: Translation<typeof en> = {
  reading: "Dateisysteme des Hosts werden gelesen",
  readingEllipsis: "Dateisysteme des Hosts werden gelesen…",
  noFilesystems:
    "Unter {path} ist kein Dateisystem des Hosts sichtbar. Hängen Sie dort ein Laufwerk schreibgeschützt ein und laden Sie neu.",
  mountedUnder: {
    one: "{count} Dateisystem schreibgeschützt unter {path} eingehängt",
    other: "{count} Dateisysteme schreibgeschützt unter {path} eingehängt",
  },
  refresh: "Aktualisieren",
  coreUnreachable:
    "Kern nicht erreichbar ({reason}) – nur das konfigurierte Stammverzeichnis wird angezeigt.",
  systemMount: "System-Einhängepunkt",
  temperatureHint: "Vom hwmon-Sensor des Hosts gemeldete Temperatur",
  cardTabs: "Details zu {name}",
  tabs: {
    usage: "Belegung",
    details: "Details",
  },
  usedAria: "{percent} belegt",
  freeOf: "{free} von {total} frei",
  usedPercent: "{used} belegt · {percent}",
  capacityUnavailable: "Kapazität nicht verfügbar",
  noFsStats: "der Host meldet keine Dateisystemstatistik für diesen Einhängepunkt",
  ioCumulative: "Die E/A-Zähler sind seit dem Systemstart kumuliert.",
  noCounters: "Für diesen Einhängepunkt sind keine Hardwarezähler verfügbar.",
  scannedAgo: "{size} gescannt · {ago}",
  neverScanned: "nie gescannt",
  scan: "Scannen",
  rescan: "Erneut scannen",
  scanning: "Wird gescannt…",
  facts: {
    model: "Modell",
    serial: "Seriennummer",
    device: "Gerät",
    backedBy: "Basiert auf",
    type: "Typ",
    bus: "Bus",
    filesystem: "Dateisystem",
    blockSize: "Blockgröße",
    inodes: "Inodes",
    read: "Gelesen",
    written: "Geschrieben",
    busy: "Auslastung",
    inFlight: "In Bearbeitung",
  },
  kinds: {
    hdd: "HDD",
    ssd: "SSD",
  },
  inodesValue: "{used} von {total} ({percent})",
  ioValue: {
    one: "{size} · {ops} Vorgang",
    other: "{size} · {ops} Vorgänge",
  },
  busySinceBoot: "{percent} seit Systemstart",
  stats: {
    summary: "{free} von {total} frei · {percent} belegt",
    detail: "{path} ({containerPath}) · {used} belegt · {free} von {total} frei",
  },
  mounts: {
    absoluteRoot: "Absolutes Stammverzeichnis",
  },
};

export default drives;
