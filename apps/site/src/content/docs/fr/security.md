---
title: Sécurité et confidentialité
description: Analyse en lecture seule, authentification par jeton, Docker en moindre privilège et validation des chemins.
---

## Analyse en lecture seule

mish ne supprime, ne déplace ni ne modifie jamais les fichiers analysés. Ses seules écritures vont
dans son propre répertoire de données (les instantanés et le catalogue).

La gestion des instantanés est destructrice pour les **données de l’application**, pas pour les
fichiers analysés : `DELETE /api/v1/scans/:id`, `POST /api/v1/gc` et `mish snapshots delete|gc`
suppriment des instantanés. Protégez l’API en conséquence.

## Authentification et exposition réseau

Par défaut, le serveur écoute sur `127.0.0.1:9543`. Une écoute sur l’interface de bouclage peut
fonctionner sans authentification ; toute autre adresse exige un jeton. Si `MISH_AUTH_TOKEN` n’est
pas défini, le serveur en génère un et l’enregistre dans `<dataDir>/auth-token` (mode `0600`).
Définissez votre propre jeton pour un accès stable.

Par défaut, les fichiers compose ne publient que sur l’interface de bouclage, mais le conteneur
écoute sur `0.0.0.0:9543` pour que Docker puisse rediriger le port. Cette écoute hors bouclage
signifie que la première visite demande le jeton généré ; lisez-le avec :

```bash
docker compose exec mish cat /data/auth-token
```

Pour un accès depuis le réseau local :

1. Définissez `MISH_PUBLISH_ADDR=0.0.0.0` et `MISH_BIND=0.0.0.0:9543`.
2. Définissez un `MISH_AUTH_TOKEN` robuste (`openssl rand -hex 32`). L’API exige
   `Authorization: Bearer <token>`.
3. Renseignez dans `MISH_ALLOWED_HOSTS` le nom d’hôte ou l’IP qu’utilisent les clients.
4. Terminez TLS sur un proxy inverse. Ne définissez `MISH_TRUST_PROXY=true` que si ce proxy est
   digne de confiance pour définir `X-Forwarded-Host`/`X-Forwarded-For`.

L’API rejette aussi les requêtes non sûres d’origine croisée et les corps POST/PUT/PATCH non JSON,
et applique une liste d’hôtes autorisés (`Host`) pour réduire le risque de DNS rebinding. Le point
de terminaison de santé reste accessible sans authentification pour le contrôle de santé du conteneur.

## Validation des chemins

`MISH_ROOTS` est une liste d’autorisation. Le moteur canonise chaque racine d’analyse demandée (en
résolvant les liens symboliques) et rejette tout ce qui n’est pas égal à une racine autorisée ou
situé en dessous. Sans racine configurée, les analyses sont refusées. Gardez cette liste aussi
restreinte que possible.

## Permissions

Le moteur a besoin d’un large accès en **lecture** au système de fichiers analysé. Le conteneur
s’exécute sous l’utilisateur non privilégié `mish` avec seulement `CAP_DAC_READ_SEARCH` ; les
systèmes de fichiers de l’hôte sont montés en lecture seule. N’ajoutez pas de capacités d’écriture
et ne montez pas les chemins de l’hôte en lecture-écriture.

## Docker

Seules des requêtes `GET` sont envoyées à l’API Docker Engine. Les fichiers compose font passer
l’application par un proxy de socket limité à GET (`POST=0`) ; le proxy est le seul service qui
touche à `docker.sock`. Définissez `MISH_DOCKER=false` pour désactiver entièrement l’intégration Docker.

Monter `docker.sock` en lecture seule **n’empêche pas** les écritures via l’API : `:ro` ne protège
que l’inode du socket. Le vrai contrôle, c’est le proxy.

## Aucune télémétrie

Aucun appel réseau externe à l’exécution. mish fonctionne entièrement hors ligne.

## Signaler une vulnérabilité

Merci de signaler les problèmes de sécurité en privé aux mainteneurs plutôt que d’ouvrir un ticket
public. Indiquez la version, le type de déploiement et une reproduction minimale. Consultez
`SECURITY.md` dans le dépôt pour la politique de divulgation en vigueur.
