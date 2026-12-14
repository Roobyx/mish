import type { Translation } from "../../translate.js";
import type en from "../en/settings.js";

const settings: Translation<typeof en> = {
  intro: "Laufzeitstatus und Snapshot-Verwaltung.",
  runtime: {
    title: "Laufzeit",
    status: "Status",
    apiServer: "API-Server",
    unreachable: "nicht erreichbar",
    connecting: "verbindet…",
    protocolUptime: "Protokoll v{protocol} · Laufzeit {uptime}",
    waitingHealth: "Warten auf die erste Statusantwort.",
    scanCore: "Scan-Kern",
    connected: "verbunden",
    idle: "inaktiv",
    unknown: "unbekannt",
    noHealth: "Noch keine Statusinformationen.",
    access: "Zugriff",
    readOnly: "schreibgeschützt",
    privacy: "Keine Telemetrie · Snapshots bleiben auf diesem Host.",
  },
  appearance: {
    title: "Darstellung",
    storedHere: "in diesem Browser gespeichert",
  },
  manage: {
    title: "Scan-Verwaltung",
    selectAll: "Alle auswählen",
    exportCsv: "Als CSV exportieren",
    exportCsvHint:
      "Wählen Sie genau einen abgeschlossenen Snapshot aus, um ihn als CSV zu exportieren",
    gc: "GC · 3 behalten",
    gcHint: "Alle Snapshots außer den 3 neuesten löschen",
    empty:
      "Noch keine Snapshots. Starten Sie einen mit <strong>+ Neuer Scan</strong> in der Kopfzeile.",
    select: "Auswählen",
    selectRoot: "{root} auswählen",
    root: "Startpfad",
    state: "Status",
    time: "Zeit",
    size: "Größe",
    items: "Elemente",
    actions: "Aktionen",
    filesDirs: "{files} · {dirs}",
    exportAsCsv: "Als CSV exportieren",
    exportRootAsCsv: "{root} als CSV exportieren",
    exported: "{root} als CSV exportiert",
    deleted: { one: "{count} Snapshot gelöscht.", other: "{count} Snapshots gelöscht." },
    gcRemoved: {
      one: "Die Speicherbereinigung hat {count} Snapshot entfernt.",
      other: "Die Speicherbereinigung hat {count} Snapshots entfernt.",
    },
    hint: "Beim Löschen eines Snapshots werden sein Index und seine Manifeste entfernt. Gescannte Dateien werden nie verändert.",
    completedAvailable: {
      one: "{count} abgeschlossener Snapshot verfügbar.",
      other: "{count} abgeschlossene Snapshots verfügbar.",
    },
  },
  confirmDelete: {
    title: "Snapshots löschen",
    subtitle: "Gescannte Dateien bleiben unangetastet.",
    body: {
      one: "{count} Snapshot löschen? Index und Manifeste werden aus dem Datenverzeichnis entfernt.",
      other:
        "{count} Snapshots löschen? Index und Manifeste werden aus dem Datenverzeichnis entfernt.",
    },
    deleting: "Wird gelöscht…",
  },
  confirmGc: {
    title: "Speicherbereinigung",
    subtitle: "Die 3 neuesten Snapshots behalten.",
    body: "Alle Snapshots außer den 3 neuesten löschen? Gescannte Dateien bleiben unangetastet.",
    collecting: "Wird bereinigt…",
    run: "GC ausführen",
  },
  language: {
    hint: "Wird aus Ihrem Browser übernommen, bis Sie eine Sprache auswählen.",
  },
  uptime: {
    minutes: "{m} Min.",
    hoursMinutes: "{h} Std. {m} Min.",
    daysHours: "{d} T. {h} Std.",
  },
};

export default settings;
