---
title: Anleitung zur Web-UI
description: Jede Ansicht, jeder Farbmodus, Drilldown, Suche und Export.
---

Der Web-Client stellt einen einzelnen Snapshot dar und koppelt alle Ansichten an dieselbe Auswahl.

## Ansichten

- **Laufwerke** — die Standardansicht. Eine Karte pro Host-Dateisystem, das in den Container
  eingehängt ist: ein Belegungsbalken mit freiem und belegtem Speicher, der Dateisystemtyp, Größe
  und Alter des neuesten Snapshots sowie die Aktionen Öffnen/Scannen. Eine Karte scannt nur ihr
  eigenes Dateisystem.
- **Treemap** — quadratisierte Rechtecke; Fläche = Größe, Verschachtelung = Hierarchie. Klicken Sie,
  um tiefer zu gehen, nutzen Sie den Navigationspfad zum Herauszoomen und fahren Sie mit der Maus
  über ein Element für einen Tooltip.
- **Sunburst / Eiszapfen / Blasen** — radiale, gestapelte und gepackte Darstellungen derselben
  Hierarchie.
- **Balken** — die 25 größten Einträge, umschaltbar zwischen belegter und scheinbarer Größe.
- **Histogramm** — Dateianzahl und Größenmasse nach Größenklassen.
- **Dateiendungen / Alter / Besitzer** — aggregierte Aufschlüsselungen mit proportionalen Balken.
- **Docker** — Containerkarten, eine Tabelle der Einhängepunkte und Live-Statistiken zu CPU und
  Arbeitsspeicher.
- **Duplikate** — Dateien mit identischen Metadaten, sortiert nach verschwendetem Speicher.
- **Vergleich** — wählen Sie einen Basis-Snapshot und sehen Sie gewachsene, geschrumpfte,
  hinzugekommene und entfernte Pfade.

## Baumbereich

Der Bereich neben dem Diagramm ist ein Baum des gesamten Snapshots, immer verwurzelt im Startpfad
des Scans — nicht in dem Ordner, in den Sie hineingegangen sind —, sodass der zurückgelegte Pfad
stets sichtbar ist und die Zeile des aktuellen Bereichs hervorgehoben wird. Ordner klappen Sie über
den Pfeil auf; Zeilen tragen statt einer Typ-Spalte ein Datei- oder Ordnersymbol (Dateisymbole sind
nach Dateiendung eingefärbt) und lassen sich nach Name, belegter und scheinbarer Größe oder
Elementanzahl sortieren.

## Laufwerksstatistik

Der Kopf des Diagrammbereichs zeigt das Dateisystem des ausgewählten Snapshots: einen kleinen
Belegungsbalken mit freiem Speicher, Gesamtgröße und belegtem Anteil in Prozent, sodass sich eine
Treemap im Verhältnis zu dem Laufwerk lesen lässt, von dem sie stammt.

## Farbmodi

Färben Sie die Treemap nach **Dateiendung** oder nach **Größe** ein. Overlays für Einhängepunkte und
Container sind beschriftet, sodass Bind-Mounts und Volumes eindeutig erkennbar sind.

## Suche und Export

Der Suchbereich filtert den aktuellen Teilbaum nach Name, Dateiendung, Typ und Größenbereich.
**Exportieren** lädt den Teilbaum als CSV oder JSON herunter.

## Teilbarer Zustand

Die aktive Ansicht, der Bereich, der Farbmodus und die Suchanfrage werden im URL-Hash kodiert
(`#view=icicle&scope=12&color=ext&q=log`), sodass sich jede Ansicht verlinken lässt.
