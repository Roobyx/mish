---
title: Fehler
description: Jeder Fehlercode von mish, was er bedeutet und wie Sie ihn beheben.
---

Jeder API-Fehler liefert dieselbe JSON-Hülle:

```json
{
  "error": "forbidden_host",
  "message": "The Host header \"mish.lan\" is not in the allowed list. Add mish.lan to MISH_ALLOWED_HOSTS, or use * behind a proxy that rewrites Host.",
  "docs": "https://mish.example/errors/#forbidden_host"
}
```

- `error` ist ein stabiler, maschinenlesbarer Code. Verzweigen Sie anhand dieses Codes, nicht anhand der Meldung.
- `message` erklärt, was passiert ist, und nennt meist den fehlerhaften Wert.
- `docs` verlinkt auf den passenden Abschnitt weiter unten.

Der `docs`-Link stammt aus `MISH_DOCS_URL`. Standardmäßig zeigt er auf diese Seite auf GitHub; setzen
Sie ihn auf Ihre Doku-Website (zum Beispiel `https://mish.example`), damit die Links die gerenderte
Seite öffnen. Eine direkte Seiten-URL wird ebenfalls akzeptiert.

## Zugriff und Authentifizierung

### unauthorized

**401.** Kein Bearer-Token, oder das Token stimmt nicht mit dem Token des Servers überein
(`MISH_AUTH_TOKEN` oder das generierte `<dataDir>/auth-token`).

Senden Sie `Authorization: Bearer <token>` an jeden Endpunkt außer `/api/v1/health`. Wenn Sie
`MISH_AUTH_TOKEN` nicht gesetzt haben, hat mish eines unter `<dataDir>/auth-token` erzeugt; lesen Sie
es mit `docker compose exec mish cat /data/auth-token` aus.

### forbidden_host

**403.** Der `Host`-Header der Anfrage steht nicht auf der Allowlist. Das ist der Schutz vor
DNS-Rebinding, und er betrifft die URL, über die Sie mish geöffnet haben, nicht den Pfad, den Sie
scannen.

Die Allowlist enthält immer `localhost`, `127.0.0.1` und `[::1]`, dazu jeden Eintrag aus
`MISH_ALLOWED_HOSTS` und die Bind-Adresse, wenn `MISH_BIND` eine konkrete IP ist. Ein Wildcard-Bind
wie `0.0.0.0:9543` fügt nichts hinzu, daher werden Clients im LAN abgewiesen, bis Sie den Namen oder
die IP eintragen, die sie verwenden.

Fügen Sie den Hostnamen oder die IP aus dem Browser zu `MISH_ALLOWED_HOSTS` hinzu, ohne Schema oder
Port:

```bash
MISH_ALLOWED_HOSTS=192.168.1.50,mish.lan
```

Verwenden Sie `MISH_ALLOWED_HOSTS=*`, wenn ein Reverse Proxy oder App-Store-Router den `Host`
umschreibt; Bearer-Token und Origin-Prüfung gelten weiterhin. Die Fehlermeldung nennt den
abgewiesenen Host.

### cross_site_request

**403.** Die Anfrage enthielt ein `Sec-Fetch-Site` außer `same-origin`/`none`. Unsichere Anfragen
werden nur von der mish-UI auf demselben Origin akzeptiert. Öffnen Sie die UI direkt, statt die API
aus dem JavaScript einer anderen Website aufzurufen.

### invalid_origin

**403.** Der `Origin`-Header ist keine auswertbare URL. Meist steckt ein Proxy dahinter, der Header
umschreibt oder entfernt. Prüfen Sie die Proxy-Konfiguration, oder setzen Sie `MISH_TRUST_PROXY=true`
nur, wenn diesem Proxy vertraut wird, die Forwarding-Header zu setzen.

### cross_origin_request

**403.** Der `Origin`-Host stimmt nicht mit dem `Host` der Anfrage überein. Öffnen Sie die UI unter
demselben Hostnamen, über den die API ausgeliefert wird. Hinter einem Proxy, der `Host` umschreibt,
fügen Sie den öffentlichen Hostnamen zu `MISH_ALLOWED_HOSTS` hinzu und setzen
`MISH_TRUST_PROXY=true`.

### unsupported_media_type

**415.** Eine `POST`/`PUT`/`PATCH`/`DELETE`-Anfrage hat nicht `Content-Type: application/json`
verwendet. Senden Sie den JSON-Content-Type, auch bei leerem Körper.

### rate_limited

**429.** Mehr als 600 Anfragen pro Minute von einem Token, einem weitergeleiteten Client oder dem
lokalen Bucket. Warten Sie und versuchen Sie es erneut. Hinter einem Proxy setzen Sie
`MISH_TRUST_PROXY=true`, damit die Buckets pro Client statt gemeinsam gelten. Die Zähler liegen im
Arbeitsspeicher und werden beim Neustart zurückgesetzt.

### payload_too_large

**413.** Der Anfragekörper hat `MISH_MAX_BODY_BYTES` (Standard 1 MiB) überschritten. Erhöhen Sie die
Grenze nur, wenn Sie wirklich größere Körper senden; Scans werden mit Pfaden gestartet, nicht mit
Dateiinhalten.

## Anfrageprüfung

### not_found

**404.** Keine Route passt zum Pfad, oder die Scan-/Snapshot-ID existiert nicht. Listen Sie Scans mit
`GET /api/v1/scans` auf und verwenden Sie eine aktuelle ID.

### docker_disabled

**404.** Die Docker-Integration ist ausgeschaltet. Setzen Sie `MISH_DOCKER=true` und stellen Sie
sicher, dass der Container den Socket-Proxy (nur GET) unter `DOCKER_HOST` erreicht.

### invalid_json

**400.** Der Anfragekörper ist kein gültiges JSON. Achten Sie auf nachgestellte Kommas, Schlüssel
ohne Anführungszeichen und einen Körper, der als Formulardaten gesendet wurde.

### invalid_roots

**400.** `roots` muss ein Array aus 1 bis 32 nicht leeren Strings sein, jeder höchstens 4096 Zeichen
lang. Senden Sie die zu scannenden Container-Pfade, zum Beispiel `{ "roots": ["/host"] }`.

### invalid_cron

**400.** `cron` muss ein Ausdruck mit 5 Feldern sein: Minute Stunde Tag-des-Monats Monat
Wochentag. Zum Beispiel läuft `0 3 * * *` täglich um 03:00.

### invalid_enabled

**400.** `enabled` muss ein Boolean sein, nicht der String `"true"`.

### invalid_export_format

**400.** Der Abfrageparameter `format` für den Export muss `csv` oder `json` sein.

### invalid_keep

**400.** `keep` muss eine Zahl sein. Sie gibt an, wie viele der neuesten Snapshots bei der GC
erhalten bleiben.

### invalid_docker_overlay_request

**400.** `/api/v1/docker/overlay-contents` erfordert sowohl den Abfrageparameter `scan` als auch
`container`.

## Kern und Scans

### invalid_params

**400.** Der Kern hat die Anfrageparameter abgelehnt. Die Meldung nennt das konkrete Problem:
- `scan roots are not configured; set MISH_ROOTS` — kein nutzbarer Startpfad ist eingehängt; siehe
  [Konfiguration](/de/configuration/).
- `root '…' is outside the configured MISH_ROOTS` — der Pfad liegt nicht unter einem erlaubten Startpfad.
- `invalid root '…'` — der Pfad existiert nicht oder lässt sich im Container nicht auflösen.
- `too many concurrent scans` — warten Sie, bis ein laufender Scan fertig ist (die Grenze liegt bei 4).
- `too many exclusions` oder `exclusion is longer than …` — reduzieren oder kürzen Sie die Muster.
- `docker integration is disabled` — setzen Sie `MISH_DOCKER=true`.

### conflict

**409.** Der Kern ist beschäftigt, oder der Vorgang kollidiert mit einem aktiven Scan. Versuchen Sie
es erneut, sobald der Scan fertig ist.

### unsupported_format

**422.** Der Snapshot wurde mit einem Indexformat geschrieben, das dieser Build nicht unterstützt,
meist nach einem Downgrade. Scannen Sie den Pfad erneut oder entfernen Sie den alten Snapshot.

### method_not_found

**502.** Der Kern implementiert eine vom Server aufgerufene Methode nicht, das heißt, Server- und
Kern-Binärdatei haben unterschiedliche Versionen. Stellen Sie passende Versionen bereit; das
Container-Image enthält beide.

### parse_error

**502.** Der Kern hat eine Antwort geliefert, die der Server nicht parsen konnte. Prüfen Sie die
Protokolle des Kerns auf einen Absturz oder vermischte Ausgaben; auch abweichende Versionen von
Server und Kern können die Ursache sein.

### invalid_request

**502.** Der Server hat dem Kern eine fehlerhafte JSON-RPC-Anfrage gesendet. Das ist ein Bug oder
eine Versionsabweichung; erfassen Sie die Versionen von Server und Kern über `GET /api/v1/version`
sowie die Protokolle.

### core_unavailable

**502.** Der Server konnte den Kern-Daemon über den Unix-Socket nicht erreichen. Prüfen Sie, ob
`MISH_CORE_BIN` auf die `mish`-Binärdatei zeigt, ob `MISH_CORE_SOCKET` dem Socket entspricht, an den
der Daemon bindet, und ob das Datenverzeichnis beschreibbar ist. Ein abgestürzter Daemon wird
automatisch neu gestartet; suchen Sie in den Container-Protokollen nach `core exited; restarting`.

### too_many_streams

**503.** Es sind mehr als `MISH_MAX_SSE` (Standard 32) Fortschrittsstreams geöffnet. Schließen Sie
einen anderen Scan-Tab oder erhöhen Sie `MISH_MAX_SSE`.

### scheduler_unavailable

**503.** Der Server wurde ohne seinen Zeitplaner gestartet. Starten Sie den Server neu; besteht das
Problem weiter, melden Sie die Versionen von Server und Kern aus `GET /api/v1/version`.

### internal_error

**500.** Ein unerwarteter Serverfehler. Die Antwort lässt Details absichtlich weg; lesen Sie die Zeile
im Serverprotokoll, die mit `"level":"error"` beginnt, und melden Sie sie zusammen mit der Version aus
`GET /api/v1/version`.

## CLI-Fehler

### cli

`mish` gibt `error: <message>` und einen `docs:`-Link auf stderr aus, oder `{ "ok": false, "error": …,
"docs": … }` mit `--json`. Die Meldung nennt den fehlgeschlagenen Schritt; die häufigsten Ursachen sind:
- **Snapshot nicht gefunden** — die ID existiert nicht oder es ist noch kein abgeschlossener Snapshot
  verfügbar. Führen Sie `mish snapshots list` aus oder übergeben Sie `--snapshot <id>`.
- **Datenverzeichnis nicht lesbar oder beschreibbar** — prüfen Sie `MISH_DATA_DIR` (Standard `./data`)
  und seine Berechtigungen.
- **Ungültiger Startpfad oder Ausschluss** — der Pfad muss existieren und unter `MISH_ROOTS` liegen;
  Globs müssen sich parsen lassen.
- **Kern läuft nicht** — für Befehle, die den Daemon aufrufen, muss `mish daemon` auf
  `MISH_CORE_SOCKET` lauschen.

Die Basis des Links stammt aus `MISH_DOCS_URL`, derselben Variable, die auch der Server verwendet.

## Start und Konfiguration

Diese Meldungen erscheinen im Container-Protokoll oder auf stderr des Prozesses, statt als API-Fehler
zurückgegeben zu werden.

### `could not persist API token to …`

Das Datenverzeichnis ist nicht beschreibbar. Hängen Sie ein beschreibbares Volume unter
`MISH_DATA_DIR` ein (die Compose-Dateien verwenden `/data`) oder setzen Sie `MISH_AUTH_TOKEN` selbst.

### `core spawn failed: …` or `core exited; restarting`

Der Server kann die Kern-Binärdatei nicht starten. Prüfen Sie, ob `MISH_CORE_BIN` existiert und
ausführbar ist, ob der Socket-Ordner existiert und ob der Prozess genug Arbeitsspeicher hat. Der
Server wartet und versucht es erneut, aber die API bleibt bei `core_unavailable`, bis der Daemon
läuft.

### `no usable MISH_ROOTS; all scan requests will be rejected`

Keiner der konfigurierten Startpfade existiert im Container. Setzen Sie `MISH_ROOTS` auf einen
eingehängten Pfad wie `/host`, und stellen Sie sicher, dass das Host-Dateisystem unter diesem Pfad
schreibgeschützt eingehängt ist.

### `MISH_DATA_DIR is empty`

Der Kern startet nicht ohne Datenverzeichnis. Setzen Sie `MISH_DATA_DIR` (Compose setzt `/data`).

### Address already in use

Ein anderer Prozess belegt den Port. Ändern Sie `MISH_PORT` (Host-Seite) oder `MISH_BIND`
(Container-Seite), oder beenden Sie den anderen Prozess.

## Siehe auch

- [Konfiguration](/de/configuration/) für jede `MISH_*`-Variable.
- [Sicherheit](/de/security/) für das Modell aus Token, Host und Proxy.
- [Fehlerbehebung](/de/troubleshooting/) für Lösungen ausgehend vom Symptom.
