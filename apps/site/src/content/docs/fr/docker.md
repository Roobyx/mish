---
title: Intégration Docker
description: Tailles des conteneurs, images et volumes, montages et statistiques en direct, en lecture seule.
---

mish dialogue avec l’API Docker Engine **en lecture seule** — uniquement des requêtes `GET`, jamais de modification.

L’intégration est facultative. Le proxy de socket n’est nécessaire que pour les vues Docker ;
l’analyse et toutes les autres vues fonctionnent sans lui. Pour vous en passer, supprimez le
service `docker-socket-proxy`, définissez `MISH_DOCKER=false` et retirez `DOCKER_HOST` et
`depends_on` du service `mish`.

## Ce qui est collecté

| Source                                | Données                                                               |
| ------------------------------------- | --------------------------------------------------------------------- |
| `/containers/json?size=1`             | liste des conteneurs, `SizeRw`, `SizeRootFs`, image, état, étiquettes |
| `/containers/{id}/json`               | montages (type, source, destination, RW)                              |
| `/containers/{id}/stats?stream=false` | CPU %, mémoire utilisée/limite, réseau RX/TX, E/S bloc                |
| `/images/json`, `/volumes`            | tailles des images et des volumes                                     |

## Moindre privilège

Ne montez pas `docker.sock` dans l’application. Les fichiers compose fournis exécutent
[`tecnativa/docker-socket-proxy`](https://github.com/Tecnativa/docker-socket-proxy), limité à GET,
et y font pointer le moteur :

```yaml
environment:
  DOCKER_HOST: tcp://docker-socket-proxy:2375
```

Le proxy définit `POST=0` (GET/HEAD uniquement) et `EVENTS=0`. Monter le socket en `:ro` ne bloque
pas les écritures : l’inode du socket est en lecture seule, mais un client connecté peut toujours
envoyer des requêtes à l’API. C’est le proxy qui assure le contrôle.

Définissez `MISH_DOCKER=false` pour désactiver entièrement la collecte Docker ; le moteur ne
contactera pas le point de terminaison et les routes de l’API Docker renverront 404.

Le collecteur accepte les points de terminaison `unix://`, `tcp://` et `http://`.

## Modes de défaillance

Pas de socket, permission refusée, ou Docker/Podman rootless → les vues Docker s’affichent comme
indisponibles et tout le reste continue de fonctionner. Docker n’est jamais obligatoire.
