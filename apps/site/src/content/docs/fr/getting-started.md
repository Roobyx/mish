---
title: Prise en main
description: Analysez un système de fichiers et explorez-le dans le navigateur en quelques minutes.
---

mish répond vite à une seule question : **où est passé mon espace disque ?** Il analyse et indexe
des systèmes de fichiers sous forme d’instantané immuable, puis sert un client web interactif et
une CLI pensée d’abord pour JSON.

## 1. Lancez-le

```bash
docker compose up -d --build
```

- Client web + API : <http://localhost:9543>
- Page d’accueil + documentation : <http://localhost:3300>

Par défaut, le fichier compose publie sur l’interface de bouclage, monte un `docker-socket-proxy`
limité à GET et exécute l’application sous un utilisateur non privilégié. Le conteneur écoute sur
`0.0.0.0:9543` pour que Docker puisse rediriger le port ; la première visite demande donc le jeton
d’API généré :

```bash
docker compose exec mish cat /data/auth-token
```

Définissez `MISH_AUTH_TOKEN` pour choisir le vôtre. Pour un accès depuis le réseau local, définissez
aussi `MISH_ALLOWED_HOSTS` ; voir [Sécurité](/fr/security/).

## 2. Analysez quelque chose

Ouvrez le client web et appuyez sur **Analyser**, ou passez par l’API. Les racines doivent se
trouver dans `MISH_ROOTS` (par défaut `/host`) :

```bash
curl -s -X POST http://localhost:9543/api/v1/scans \
  -H 'content-type: application/json' \
  -d '{"roots":["/host/etc"]}'
```

Si `MISH_AUTH_TOKEN` est défini, ajoutez `-H "Authorization: Bearer $MISH_AUTH_TOKEN"`.

## 3. Explorez

- **Compartimentage** — la surface est la taille ; cliquez sur un rectangle pour descendre.
- **Rayons de soleil / Stalactites / Bulles** — d’autres lectures de la même hiérarchie.
- **Barres / Histogramme / Extensions / Ancienneté / Propriétaires** — vues classées et agrégées.
- **Docker** — taille par conteneur, montages et statistiques en direct.
- **Doublons / Comparaison** — candidats au nettoyage et croissance entre deux instantanés.

## Ensuite

- [Installation](/fr/installation/) — compose, Portainer, binaire.
- [Guide de l’interface web](/fr/web-ui/) — chaque vue et chaque mode de couleur.
- [Référence CLI](/fr/cli/) — l’ensemble des commandes.
