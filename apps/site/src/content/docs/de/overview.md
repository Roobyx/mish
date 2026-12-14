---
title: Übersicht
description: Was mish indexiert, wie ein Snapshot gespeichert wird und wo Sie anfangen.
---

mish beantwortet eine Frage: Wo ist der Speicherplatz geblieben? Es scannt ein Dateisystem in einen
unveränderlichen Snapshot, liefert einen interaktiven Web-Client aus einem headless Daemon und stellt
denselben Index über eine JSON-first-CLI bereit.

## Hier anfangen

- [Erste Schritte](/de/getting-started/): Compose-Stack starten, einen Pfad scannen, die Karte öffnen.
- [Installation](/de/installation/): Compose, Portainer und aus dem Quellcode.
- [Anleitung zur Web-UI](/de/web-ui/): jede Ansicht, jeder Farbmodus und jede Drilldown-Ebene.

## Was ein Snapshot ist

Ein Snapshot ist ein Ordner mit flachen Dateien, keine Datenbank. Abfragen lesen ihn; sie
durchlaufen das Dateisystem nie erneut.

Er enthält vier flache Dateien:

- `manifest.json`: Metadaten, Statistiken, die Tabelle der Dateiendungen und Scan-Fehler.
- `nodes.bin`: Knotendatensätze fester Größe, mit dem Pre-Order-Index als ID.
- `names.bin`: aneinandergereihte Namen.
- `subtree.bin`: eine u32-Teilbaumgröße pro Knoten.

Knoten werden in Pre-Order ausgegeben, daher ist jeder Teilbaum ein zusammenhängender ID-Bereich.
`subtree_size` wird beim Scan auf dem Rückweg nach oben berechnet. Durch diese eine Spalte ist die
Summe eines Ordners ein einziger Lesezugriff.

## Der Rest der Doku

- [Architektur](/de/architecture/): die Prozessgrenze, das Indexformat und der Datenfluss.
- [CLI](/de/cli/): jeder Befehl, der JSON-Vertrag und die Terminalansicht.
- [API](/de/api/): REST- und SSE-Endpunkte für den Web-Client.
- [Docker](/de/docker/): was erfasst wird und wie der Socket schreibgeschützt bleibt.
- [Konfiguration](/de/configuration/): Umgebungsvariablen und Standardwerte.
- [Sicherheit](/de/security/): Garantien für reinen Lesezugriff, Berechtigungen und Netzwerkfreigabe.
- [Fehlerbehebung](/de/troubleshooting/): die Fehlerfälle und was Sie zuerst prüfen sollten.
