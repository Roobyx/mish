---
title: Fehlerbehebung
description: Eine leere Docker-Ansicht, ein belegter Port, ein fehlgeschlagener Scan und ein fehlender Snapshot.
---

Jeder API-Fehler hat einen stabilen Code, eine verständliche Meldung und einen Link zur Lösung. Die
vollständige Liste steht unter [Fehler](/de/errors/); diese Seite behandelt die häufigen Fälle
ausgehend vom Symptom.

## Die Docker-Ansicht ist leer

Der Docker-Socket ist nicht erreichbar. Prüfen Sie, ob `docker-socket-proxy` läuft und `DOCKER_HOST`
darauf zeigt (`tcp://docker-socket-proxy:2375`). Rootless Docker und Podman werden nach bestem
Bemühen unterstützt.

## Scans übersehen Dateien

Dem Kern fehlt die Leseberechtigung für einige Ordner. Führen Sie ihn als root aus oder gewähren Sie
`CAP_DAC_READ_SEARCH`. Nicht lesbare Einträge werden als Fehler erfasst, und der Scan läuft weiter;
prüfen Sie die Anzahl `errors` des Snapshots.

## Der Kern wird als „idle“ angezeigt

Der Server hat sich noch nicht mit dem Daemon verbunden. Prüfen Sie, ob `MISH_CORE_SOCKET` dem
Socket entspricht, an den der Daemon gebunden ist, und ob `MISH_CORE_BIN` auf die `mish`-Binärdatei
zeigt.

## Der Port der Website ist bereits belegt

Setzen Sie `MISH_SITE_PORT` auf einen freien Port des Hosts (der kanonische Port ist 3000).

## Größen weichen von `du` ab

mish meldet standardmäßig die **belegte** Größe (`st_blocks * 512`) und zählt Hardlinks nur einmal.
Vergleichen Sie mit `du` (ebenfalls belegt, berücksichtigt Hardlinks) statt mit
`du --apparent-size`. Sparse-Dateien melden beide Metriken.

## Den Index zurücksetzen

Stoppen Sie den Stack, entfernen Sie das Daten-Volume und scannen Sie erneut. mish rührt gescannte
Dateien nie an.
