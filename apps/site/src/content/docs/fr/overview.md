---
title: Vue d’ensemble
description: Ce que mish indexe, comment un instantané est stocké et par où commencer.
---

mish répond à une seule question : où est passé l’espace disque ? Il analyse un système de fichiers
pour en tirer un instantané immuable, sert un client web interactif depuis un démon sans interface,
et expose le même index via une CLI pensée d’abord pour JSON.

## Par où commencer

- [Prise en main](/fr/getting-started/) : lancer la pile compose, analyser un chemin, ouvrir la carte.
- [Installation](/fr/installation/) : compose, Portainer et depuis les sources.
- [Guide de l’interface web](/fr/web-ui/) : chaque vue, chaque mode de couleur et la navigation en profondeur.

## Qu’est-ce qu’un instantané ?

Un instantané est un dossier de fichiers plats, pas une base de données. Les requêtes le lisent ;
elles ne reparcourent jamais le système de fichiers.

Il contient quatre fichiers plats :

- `manifest.json` : métadonnées, statistiques, table des extensions et erreurs d’analyse.
- `nodes.bin` : enregistrements de nœuds de taille fixe, dont l’identifiant est l’indice en préordre.
- `names.bin` : les noms concaténés.
- `subtree.bin` : une taille de sous-arbre u32 par nœud.

Les nœuds sont émis en préordre, si bien que chaque sous-arbre occupe une plage d’identifiants
contiguë. `subtree_size` est calculé à la remontée pendant l’analyse. Grâce à cette seule colonne,
le total d’un dossier ne coûte qu’une lecture.

## Le reste de la documentation

- [Architecture](/fr/architecture/) : la frontière entre processus, le format d’index et le flux de données.
- [CLI](/fr/cli/) : chaque commande, le contrat JSON et la vue terminal.
- [API](/fr/api/) : les points de terminaison REST et SSE du client web.
- [Docker](/fr/docker/) : ce qui est collecté et comment garder le socket en lecture seule.
- [Configuration](/fr/configuration/) : variables d’environnement et valeurs par défaut.
- [Sécurité](/fr/security/) : garanties de lecture seule, permissions et exposition réseau.
- [Dépannage](/fr/troubleshooting/) : les modes de défaillance et ce qu’il faut vérifier en premier.
