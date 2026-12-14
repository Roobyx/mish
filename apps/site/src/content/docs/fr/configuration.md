---
title: Configuration
description: Chaque variable d’environnement, port, montage et option d’analyse, avec sa valeur par défaut et son rôle.
---

## Variables d’environnement

| Variable              | Défaut                                   | Rôle                                                                                       |
| --------------------- | ---------------------------------------- | ------------------------------------------------------------------------------------------ |
| `MISH_DATA_DIR`       | `./data`                                 | Catalogue, instantanés et journal                                                          |
| `MISH_BIND`           | `127.0.0.1:9543`                         | Adresse d’écoute du serveur ; hors bouclage, un jeton est obligatoire                      |
| `MISH_AUTH_TOKEN`     | —                                        | Jeton Bearer exigé par l’API (obligatoire pour une écoute hors bouclage)                   |
| `MISH_ALLOWED_HOSTS`  | `localhost,127.0.0.1,[::1]`              | En-têtes `Host` acceptés (protection contre le DNS rebinding)                              |
| `MISH_TRUST_PROXY`    | `false`                                  | Faire confiance à `X-Forwarded-Host`/`X-Forwarded-For` venant d’un proxy inverse           |
| `MISH_MAX_SSE`        | `32`                                     | Nombre maximal de flux de progression SSE simultanés                                       |
| `MISH_MAX_BODY_BYTES` | `1048576`                                | Taille maximale du corps de requête JSON                                                   |
| `MISH_DOCS_URL`       | Page des erreurs sur GitHub              | URL de base ou de page de la doc utilisée pour le lien `docs` des erreurs (`/errors/#<code>`) |
| `MISH_CORE_SOCKET`    | `/tmp/mish.sock`                         | Socket Unix du démon du moteur                                                             |
| `MISH_CORE_BIN`       | —                                        | Chemin du binaire `mish` que le serveur supervise                                          |
| `MISH_ROOTS`          | —                                        | Liste canonique des racines analysables (séparées par des virgules) ; vide, toute analyse est refusée |
| `MISH_DOCKER`         | `false`                                  | Activer l’intégration Docker (conditionne aussi le collecteur du moteur)                   |
| `MISH_WEB_DIR`        | —                                        | Dossier des ressources de la SPA compilée à servir                                         |
| `MISH_DOCKER_SOCKET`  | `$DOCKER_HOST` ou `/var/run/docker.sock` | Point de terminaison Docker (`unix://`, `tcp://`)                                          |
| `DOCKER_HOST`         | —                                        | Point de terminaison Docker utilisé quand `MISH_DOCKER_SOCKET` n’est pas défini            |

Compose lit aussi `MISH_PUBLISH_ADDR` (par défaut `127.0.0.1`), `MISH_PORT` et
`MISH_SITE_PORT`.

## Authentification

Définissez `MISH_AUTH_TOKEN` et envoyez `Authorization: Bearer <token>` sur chaque requête d’API sauf
`/api/v1/health`. Le client web demande le jeton une fois par onglet et le conserve dans
`sessionStorage` ; il n’est jamais placé dans une URL. Si une écoute hors bouclage n’a pas de jeton,
le serveur en génère un et l’écrit dans `<dataDir>/auth-token` (mode `0600`). Un proxy inverse peut
aussi fournir sa propre authentification à la place.

## Options d’analyse

`incremental`, `oneFileSystem` (vrai par défaut), `followSymlinks`, `exclusions` (globs au format gitignore),
`ignoreFiles`, `threads`, `allocated` (vrai par défaut).

Des limites sont appliquées dans le serveur et le moteur : au plus 32 racines, 128 exclusions,
4 analyses simultanées, 10k résultats de requête, une profondeur de 32 et un plafond d’export de 100k.

## Instantanés et nettoyage

Chaque analyse produit un instantané immuable. `snapshots gc --keep N` (ou `POST /api/v1/gc`)
supprime les instantanés terminés au-delà des N plus récents. Sauvegarder les données = copier
`blocks/` (s’il existe), `snapshots/` et `catalog.db`.
