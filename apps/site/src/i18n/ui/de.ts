// German landing strings.
import type { Translation } from "../types.js";
import type en from "./en.js";

const de: Translation<typeof en> = {
  meta: {
    title: "mish — Speicherplatzanalyse für Linux-Server",
    description:
      "Scannen Sie ein Dateisystem einmal und erkunden Sie es dann als interaktive Treemap im Browser. Schreibgeschützt, Docker-fähig, JSON-first und für Server gebaut.",
  },
  skipLink: "Zum Inhalt springen",
  language: {
    label: "Sprache",
    menuLabel: "Sprache wählen",
  },
  header: {
    homeLabel: "mish, Startseite",
    primaryNav: "Hauptnavigation",
    mobileNav: "Mobile Navigation",
    nav: {
      why: "Warum",
      how: "Wie",
      views: "Ansichten",
      docs: "Doku",
    },
    getStarted: "Loslegen",
    menu: "Menü",
  },
  copy: {
    button: "Kopieren",
    copied: "Kopiert",
    copiedStatus: "In die Zwischenablage kopiert.",
    failed: "Markieren und kopieren",
    failedStatus: "Kopieren fehlgeschlagen. Markieren Sie den Befehl und kopieren Sie ihn manuell.",
  },
  hero: {
    title: "Wo ist der Speicherplatz geblieben?",
    lede: "Eine schreibgeschützte Speicherplatzanalyse. Indexieren Sie ein Dateisystem einmal und durchstöbern Sie es dann im Browser. Die Fläche entspricht den belegten Bytes – der größte Ordner ist der größte Block.",
    ctaDocker: "Mit Docker starten",
    ctaViews: "Ansichten ansehen",
    trust: "Von Grund auf schreibgeschützt. {license}.",
    factsLabel: "Eigenschaften",
    facts: {
      folderSizes: { label: "Ordnergrößen", note: "ein Spaltenzugriff" },
      scanMemory: { label: "Scan-Speicher", note: "streamt auf die Festplatte" },
      telemetry: { label: "Telemetrie-Aufrufe", note: "standardmäßig offline" },
    },
  },
  map: {
    crumbsLabel: "Snapshot-Pfad",
    root: "Snapshot",
    sampleTag: "Beispiel-Snapshot",
    path: "Pfad",
    allocated: "Belegt",
    items: "Elemente",
    canvasLabel: "Treemap des Beispiel-Snapshots",
    legendLabel: "Farblegende",
    hint: "Öffnen Sie einen Block, um tiefer zu gehen.",
    back: "Eine Ebene nach oben",
    caption:
      "Eine funktionierende Karte eines Beispiel-Snapshots. Der Client folgt derselben Regel: Die Fläche entspricht den belegten Bytes.",
    blockOpen: "{name} {size}, {items} Elemente. {path} öffnen.",
    blockSelect: "{name} {size}, {items} Elemente. {path} auswählen.",
    selected: "{path} ausgewählt, {size}. Dieses Beispiel enthält keine tiefere Aufschlüsselung.",
    opened: "{path} geöffnet. {count} Einträge.",
    kinds: {
      containers: "Container",
      volumes: "Volumes",
      images: "Images",
      cache: "Cache",
      logs: "Protokolle",
      system: "System",
      home: "Home",
      data: "Daten",
      other: "Sonstiges",
    },
  },
  statement: {
    titleLine1: "Fläche sind Bytes.",
    titleLine2: "Sonst nichts.",
    body1:
      "Ein doppelt so großer Ordner bekommt die doppelte Fläche. Keine Tortendiagramme, die kleine Ordner größer wirken lassen, keine Top-10-Liste, die den Rest verschweigt.",
    body2:
      "Die Karte ist der gezeichnete Index. Lesen Sie einen Block auf einen Blick, oder öffnen Sie ihn und gehen Sie weiter. Die Zahlen verlassen nie den Baum.",
  },
  howItWorks: {
    title: "Einmal scannen. Nie wieder warten.",
    lede: "Der Scanner ist ein Stream. Der Index besteht aus flachen Dateien. Abfragen sind Lesezugriffe, keine Durchläufe.",
    artifactLabel: "Artefakt: {title}",
    more: "Zur Architektur",
    steps: {
      scan: {
        title: "Scannen",
        copy: "Der Scanner durchläuft den Baum in Pre-Order und streamt Knotendatensätze auf die Festplatte. Der Speicherbedarf hängt von der Tiefe ab, nicht von der Anzahl der Dateien. Hardlinks werden nur einmal gezählt.",
      },
      index: {
        title: "Indexieren",
        copy: "Ein Snapshot besteht aus vier flachen Dateien: einem Manifest, Knotendatensätzen fester Größe, aneinandergereihten Namen und einer Spalte mit Teilbaumgrößen. Ordnersummen sind ein einziger Lesezugriff, keine rekursive Abfrage.",
      },
      explore: {
        title: "Erkunden",
        copy: "Der Daemon liefert tiefenbegrenzte Kacheln über einen Unix-Socket. Der Browser erhält nur die Rechtecke, die er zeichnen kann, niemals fünfzig Millionen Zeilen. Jeder Befehl und jeder Endpunkt spricht JSON.",
      },
    },
  },
  views: {
    title: "Derselbe Snapshot, sechsmal anders gelesen.",
    lede: "Alle Ansichten teilen sich dieselbe Auswahl. Ändern Sie den Bereich in einer, und die anderen folgen. Keine Ansicht lädt den Baum neu.",
    tabsLabel: "Ansichten",
    sampleMeta: "Beispiel-Snapshot, {size}",
    guide: "Anleitung zur Web-UI",
    also: "Außerdem im Client: Histogramm, Aufschlüsselungen nach Dateiendung, Alter und Besitzer, mögliche Duplikate und Snapshot-Vergleich.",
    itemCount: "{count} Elemente",
    /** Upper case. */
    barsHeading: "TOP 6 NACH BELEGUNG",
    /** Upper case. */
    containersHeading: "CONTAINER",
    /** Upper case. */
    sample: "BEISPIEL",
    items: {
      treemap: {
        name: "Treemap",
        blurb:
          "Die Fläche entspricht den belegten Bytes. Klicken Sie auf einen Block, um tiefer zu gehen; über den Navigationspfad geht es zurück.",
      },
      sunburst: {
        name: "Sunburst",
        blurb:
          "Dieselbe Hierarchie auf einer radialen Achse. Die Tiefe erkennen Sie auf einen Blick, genaue Größen nicht.",
      },
      icicle: {
        name: "Eiszapfen",
        blurb:
          "Eine Zeile pro Tiefenebene, sodass sich ein Pfad als gerade Linie vom Stammverzeichnis bis zur Datei liest.",
      },
      bubble: {
        name: "Blasen",
        blurb:
          "Gepackte Kreise für die größten Einträge. So sehen Sie schnell, was den Baum dominiert.",
      },
      bars: {
        name: "Balken",
        blurb:
          "Die 25 größten Einträge als Rangliste. Wechseln Sie zwischen belegter und scheinbarer Größe.",
      },
      docker: {
        name: "Docker",
        blurb:
          "Größen von Containern, Images und Volumes, dazu Live-Werte für CPU und Arbeitsspeicher über einen reinen GET-Socket.",
      },
    },
  },
  metrics: {
    /** Upper case. Short label before a CPU percentage. */
    cpu: "CPU {value}",
    /** Upper case. Short label before a memory size. */
    mem: "RAM {value}",
  },
  docker: {
    title: "Die größten Ordner stecken in Containern.",
    body1:
      "mish liest die Größen von Containern, Images und Volumes aus der Docker-Engine-API und ordnet Einhängepunkte dem Snapshot zu. Ein Volume ist in der Treemap keine rätselhafte Zahl mehr.",
    body2:
      "Der Socket ist über einen Proxy auf GET beschränkt. Die App erhält nie Schreibzugriff auf Docker, und ohne Socket melden die Docker-Ansichten, dass sie nicht verfügbar sind. Alles andere funktioniert weiter.",
    tag: "Nur GET",
    link: "Docker-Integration",
    cardLabel: "Beispiel einer Container-Ansicht",
    cardTitle: "Container",
    cardTag: "Beispiel",
    noMounts: "keine",
  },
  install: {
    title: "Drei Befehle. Dann die Karte öffnen.",
    lede: "Die Compose-Datei baut den Rust-Kern, die API und den Web-Client, hängt den Host schreibgeschützt ein und startet einen Docker-Proxy, der nur GET erlaubt.",
    requirements: {
      os: {
        label: "Betriebssystem",
        value: "Linux. Der portable Scanner lässt sich auch unter macOS und Windows bauen.",
      },
      runtime: { label: "Laufzeitumgebung", value: "Docker Engine mit Compose v2." },
      access: {
        label: "Zugriff",
        value: "Root oder CAP_DAC_READ_SEARCH für einen Scan des gesamten Dateisystems.",
      },
    },
    note: "Öffnen Sie {url} und klicken Sie auf Scannen. Beginnen Sie mit {var} oder {home}; ein vollständiger Scan von {root} dauert so lange, wie die Festplatte braucht.",
    terminal: "Terminal",
    commandsLabel: "Installationsbefehle",
    links: {
      zip: ".zip herunterladen",
      portainer: "Portainer-Stack",
      source: "Aus dem Quellcode",
      cli: "CLI-Referenz",
    },
  },
  trust: {
    title: "Was mish nicht tut.",
    items: {
      readOnly: {
        title: "Schreibgeschützt",
        copy: "Kein Löschen, Verschieben oder Bearbeiten. Geschrieben wird nur in das eigene Datenverzeichnis.",
      },
      telemetry: {
        title: "Keine Telemetrie",
        copy: "Keine externen Aufrufe zur Laufzeit. Es funktioniert auch ohne Netzwerkkabel.",
      },
      docker: {
        title: "Docker nur mit GET",
        copy: "Die App spricht mit einem Socket-Proxy, der nur GET erlaubt. Schreibzugriff erhält sie nie.",
      },
      paths: {
        title: "Geprüfte Pfade",
        copy: "API-Pfade werden gegen die indexierten Startpfade geprüft. Zugriffe außerhalb davon werden abgewiesen.",
      },
    },
    note: "Keine Authentifizierung in v1. Binden Sie an localhost oder setzen Sie TLS davor.",
    link: "Details zur Sicherheit",
  },
  faq: {
    title: "Fragen aus dem Betrieb.",
    lede: "Hier die kurzen Antworten. Die ausführlichen stehen in der Doku, einschließlich Berechtigungen und Fehlerfällen.",
    more: "Fehlerbehebung",
    items: {
      changes: {
        q: "Verändert mish etwas auf der Festplatte?",
        a: "Nein. mish löscht, verschiebt oder bearbeitet niemals gescannte Dateien, und v1 bietet keine destruktive Operation. Snapshots werden in das eigene Datenverzeichnis geschrieben und nirgendwo sonst hin.",
      },
      memory: {
        q: "Wie viel Arbeitsspeicher braucht ein Scan?",
        a: "Der Scanner streamt Knoten auf die Festplatte, wobei der Zustand mit der Tiefe wächst, nicht mit der Dateianzahl. Das Designziel liegt unter 512 MB bei 50 Millionen Dateien und unter 1 GB für den gesamten Stack. Messen Sie Ihren eigenen Baum, bevor Sie 50 Mio. Dateien scannen.",
      },
      root: {
        q: "Brauche ich Root-Rechte?",
        a: "Für einen Scan des gesamten Dateisystems ja, oder CAP_DAC_READ_SEARCH. Wenn Sie einen engeren Pfad schreibgeschützt einhängen, geht es auch ohne weitreichenden Zugriff.",
      },
      rootless: {
        q: "Was passiert mit Rootless Docker oder Podman?",
        a: "Die Docker-Ansichten melden, dass sie nicht verfügbar sind. Scanner, Index und alle anderen Ansichten funktionieren weiter. Docker ist optional.",
      },
      auth: {
        q: "Gibt es eine Authentifizierung?",
        a: "Nicht in v1. Binden Sie mish an localhost oder setzen Sie einen Reverse Proxy mit TLS davor. Geben Sie Port 9543 nicht direkt ins Internet frei.",
      },
      platforms: {
        q: "Welche Plattformen werden unterstützt?",
        a: "Linux ist die Hauptplattform und hat den schnellen Pfad. Der portable Scanner lässt sich unter macOS und Windows bauen; optimiert ist aber der Linux-Pfad.",
      },
      update: {
        q: "Wie aktualisiere ich?",
        a: "Führen Sie git pull aus, dann docker compose up -d --build. Die Snapshots bleiben im Volume mish-data erhalten.",
      },
      scripts: {
        q: "Kann ich mish aus Skripten abfragen?",
        a: "Ja. Jeder CLI-Befehl gibt mit --json JSON aus, und der Daemon stellt einen versionierten JSON-RPC-Socket bereit. Die REST-API bildet ihn für den Web-Client ab.",
      },
    },
  },
  footer: {
    title: "Richten Sie es auf eine Festplatte.",
    srTitle: "Fußzeile der Website",
    tagline: "Ein schneller, headless Festplattenindex, den Sie im Browser durchstöbern.",
    colophon: "Gesetzt in Supreme und Azeret Mono. Gebaut mit Rust, Bun, Svelte und Astro.",
    groups: {
      product: {
        title: "Produkt",
        links: { why: "Warum", views: "Ansichten", install: "Installation" },
      },
      docs: {
        title: "Doku",
        links: {
          overview: "Übersicht",
          gettingStarted: "Erste Schritte",
          installation: "Installation",
          webUi: "Web-UI",
        },
      },
      reference: {
        title: "Referenz",
        links: { cli: "CLI", api: "API", architecture: "Architektur", security: "Sicherheit" },
      },
      project: {
        title: "Projekt",
        links: {
          github: "GitHub",
          changelog: "Änderungsprotokoll",
          license: "Lizenz",
          issues: "Issues",
        },
      },
    },
  },
  notFound: {
    title: "Seite nicht gefunden",
    description:
      "Dieser Pfad ist nicht im mish-Index. Kehren Sie zur Karte zurück oder öffnen Sie die Dokumentation.",
    heading: "Dieser Pfad ist nicht im Index.",
    lede: "Die angeforderte Seite ist nicht in diesem Snapshot. Die Karte ist noch da, und die Doku beschreibt jede Ansicht, jeden Befehl und jeden Endpunkt.",
    back: "Zurück zur Karte",
    docs: "Doku öffnen",
  },
};

export default de;
