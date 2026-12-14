---
title: Sicherheit & Datenschutz
description: Schreibgeschütztes Scannen, Token-Authentifizierung, Docker mit minimalen Rechten und Pfadprüfung.
---

## Schreibgeschütztes Scannen

mish löscht, verschiebt oder verändert niemals gescannte Dateien. Geschrieben wird ausschließlich in
das eigene Datenverzeichnis (Snapshots und Katalog).

Die Snapshot-Verwaltung ist destruktiv für **Anwendungsdaten**, nicht für gescannte Dateien: `DELETE
/api/v1/scans/:id`, `POST /api/v1/gc` und `mish snapshots delete|gc` entfernen Snapshots. Schützen
Sie die API entsprechend.

## Authentifizierung und Netzwerkfreigabe

Der Server bindet standardmäßig an `127.0.0.1:9543`. Ein Loopback-Bind darf ohne Authentifizierung
laufen; jeder andere Bind erfordert ein Token. Ist `MISH_AUTH_TOKEN` nicht gesetzt, erzeugt der
Server eines und speichert es dauerhaft in `<dataDir>/auth-token` (Modus `0600`). Setzen Sie ein
eigenes Token für einen stabilen Zugang.

Die Compose-Dateien veröffentlichen standardmäßig nur auf Loopback, aber der Container lauscht auf
`0.0.0.0:9543`, damit Docker den Port weiterleiten kann. Wegen dieses Binds außerhalb von Loopback
fragt der erste Besuch nach dem generierten Token; lesen Sie es so aus:

```bash
docker compose exec mish cat /data/auth-token
```

Für Zugriff im LAN:

1. Setzen Sie `MISH_PUBLISH_ADDR=0.0.0.0` und `MISH_BIND=0.0.0.0:9543`.
2. Setzen Sie ein starkes `MISH_AUTH_TOKEN` (`openssl rand -hex 32`). Die API verlangt
   `Authorization: Bearer <token>`.
3. Setzen Sie `MISH_ALLOWED_HOSTS` auf den Hostnamen bzw. die IP, die die Clients verwenden.
4. Terminieren Sie TLS an einem Reverse Proxy. Setzen Sie `MISH_TRUST_PROXY=true` nur, wenn diesem
   Proxy vertraut wird, `X-Forwarded-Host`/`X-Forwarded-For` zu setzen.

Die API lehnt außerdem unsichere Cross-Origin-Anfragen und POST/PUT/PATCH-Körper ohne JSON ab und
wendet eine Host-Allowlist an, um das Risiko von DNS-Rebinding zu verringern. Der Health-Endpunkt
bleibt für den Healthcheck des Containers ohne Authentifizierung erreichbar.

## Pfadprüfung

`MISH_ROOTS` ist eine Allowlist. Der Kern kanonisiert jeden angeforderten Startpfad (inklusive
Auflösung von Symlinks) und lehnt alles ab, was nicht einem erlaubten Startpfad entspricht oder
darunter liegt. Sind keine Startpfade konfiguriert, werden Scans abgelehnt. Halten Sie die Liste so
eng wie möglich.

## Berechtigungen

Der Kern benötigt umfassenden **Lese**zugriff auf das gescannte Dateisystem. Der Container läuft als
unprivilegierter Benutzer `mish` mit nur `CAP_DAC_READ_SEARCH`; Host-Dateisysteme werden
schreibgeschützt eingehängt. Fügen Sie keine Schreib-Capabilities hinzu und hängen Sie Host-Pfade
nicht mit Schreibzugriff ein.

## Docker

An die Docker-Engine-API werden nur `GET`-Anfragen gesendet. Die Compose-Dateien leiten die App über
einen Socket-Proxy, der nur GET erlaubt (`POST=0`); der Proxy ist der einzige Dienst, der
`docker.sock` berührt. Setzen Sie `MISH_DOCKER=false`, um die Docker-Integration vollständig
abzuschalten.

`docker.sock` schreibgeschützt einzuhängen verhindert **keine** Schreibzugriffe auf die API: `:ro`
schützt nur den Socket-Inode. Die eigentliche Kontrolle ist der Proxy.

## Keine Telemetrie

Zur Laufzeit gibt es keine externen Netzwerkaufrufe. mish funktioniert vollständig offline.

## Eine Sicherheitslücke melden

Bitte melden Sie Sicherheitsprobleme vertraulich an die Maintainer, statt ein öffentliches Issue zu
eröffnen. Geben Sie die Version, die Art des Deployments und eine minimale Reproduktion an. Die
aktuelle Richtlinie zur Offenlegung finden Sie in `SECURITY.md` im Repository.
