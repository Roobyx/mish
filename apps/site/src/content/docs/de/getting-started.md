---
title: Erste Schritte
description: Scannen Sie ein Dateisystem und erkunden Sie es in wenigen Minuten im Browser.
---

mish beantwortet eine Frage schnell: **Wo ist mein Speicherplatz geblieben?** Es scannt und
indexiert Dateisysteme in einen unveränderlichen Snapshot und stellt dann einen interaktiven
Web-Client und eine JSON-first-CLI bereit.

## 1. Starten

```bash
docker compose up -d --build
```

- Web-Client + API: <http://localhost:9543>
- Landingpage + Doku: <http://localhost:3300>

Die Compose-Datei veröffentlicht standardmäßig nur auf Loopback, bindet einen `docker-socket-proxy`
ein, der nur GET erlaubt, und führt die App als unprivilegierten Benutzer aus. Der Container bindet
an `0.0.0.0:9543`, damit Docker den Port weiterleiten kann. Deshalb fragt der erste Besuch nach dem
generierten API-Token:

```bash
docker compose exec mish cat /data/auth-token
```

Setzen Sie `MISH_AUTH_TOKEN`, um ein eigenes zu wählen. Für Zugriff im LAN setzen Sie außerdem
`MISH_ALLOWED_HOSTS`; siehe [Sicherheit](/de/security/).

## 2. Etwas scannen

Öffnen Sie den Web-Client und klicken Sie auf **Scannen**, oder verwenden Sie die API. Startpfade
müssen innerhalb von `MISH_ROOTS` liegen (Standard ist `/host`):

```bash
curl -s -X POST http://localhost:9543/api/v1/scans \
  -H 'content-type: application/json' \
  -d '{"roots":["/host/etc"]}'
```

Wenn `MISH_AUTH_TOKEN` gesetzt ist, ergänzen Sie `-H "Authorization: Bearer $MISH_AUTH_TOKEN"`.

## 3. Erkunden

- **Treemap** — die Fläche ist die Größe; klicken Sie auf ein Rechteck, um tiefer zu gehen.
- **Sunburst / Eiszapfen / Blasen** — andere Darstellungen derselben Hierarchie.
- **Balken / Histogramm / Dateiendungen / Alter / Besitzer** — Ranglisten und aggregierte Ansichten.
- **Docker** — Größe, Einhängepunkte und Live-Statistiken pro Container.
- **Duplikate / Vergleich** — Kandidaten zum Aufräumen und Wachstum zwischen zwei Snapshots.

## Weiter

- [Installation](/de/installation/) — Compose, Portainer, Binärdatei.
- [Anleitung zur Web-UI](/de/web-ui/) — jede Ansicht und jeder Farbmodus.
- [CLI-Referenz](/de/cli/) — alle Befehle im Überblick.
