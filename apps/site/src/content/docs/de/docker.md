---
title: Docker-Integration
description: Schreibgeschützte Größen von Containern, Images und Volumes, Einhängepunkte und Live-Statistiken.
---

mish spricht mit der Docker-Engine-API **schreibgeschützt** — nur `GET`-Anfragen, niemals eine
Änderung.

Die Integration ist optional. Der Socket-Proxy wird nur für die Docker-Ansichten benötigt; das
Scannen und alle anderen Ansichten funktionieren ohne ihn. Um ohne ihn zu arbeiten, entfernen Sie
den Dienst `docker-socket-proxy`, setzen `MISH_DOCKER=false` und entfernen `DOCKER_HOST` und
`depends_on` aus `mish`.

## Was erfasst wird

| Quelle                                | Daten                                                                  |
| ------------------------------------- | ---------------------------------------------------------------------- |
| `/containers/json?size=1`             | Containerliste, `SizeRw`, `SizeRootFs`, Image, Status, Labels          |
| `/containers/{id}/json`               | Einhängepunkte (Typ, Quelle, Ziel, RW)                                 |
| `/containers/{id}/stats?stream=false` | CPU %, Arbeitsspeicher belegt/Limit, Netzwerk RX/TX, Block-E/A         |
| `/images/json`, `/volumes`            | Größen von Images und Volumes                                          |

## Minimale Rechte

Hängen Sie `docker.sock` nicht in die App ein. Die mitgelieferten Compose-Dateien starten den
[`tecnativa/docker-socket-proxy`](https://github.com/Tecnativa/docker-socket-proxy), der nur GET
erlaubt, und richten den Kern darauf aus:

```yaml
environment:
  DOCKER_HOST: tcp://docker-socket-proxy:2375
```

Der Proxy setzt `POST=0` (nur GET/HEAD) und `EVENTS=0`. Den Socket mit `:ro` einzuhängen ist keine
Schreibsperre: Der Socket-Inode ist schreibgeschützt, aber ein verbundener Client kann trotzdem
API-Anfragen senden. Die eigentliche Kontrolle ist der Proxy.

Setzen Sie `MISH_DOCKER=false`, um die Docker-Erfassung vollständig abzuschalten; der Kern
kontaktiert den Endpunkt dann nicht, und die Docker-API-Routen liefern 404.

Der Collector akzeptiert Endpunkte mit `unix://`, `tcp://` und `http://`.

## Fehlerfälle

Kein Socket, Zugriff verweigert oder Rootless Docker/Podman → die Docker-Ansichten melden, dass sie
nicht verfügbar sind, und alles andere funktioniert weiter. Docker ist nie erforderlich.
