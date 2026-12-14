---
title: Guide de l’interface web
description: Chaque vue, mode de couleur, navigation en profondeur, recherche et export.
---

Le client web s’appuie sur un seul instantané et garde toutes les vues liées à la même sélection.

## Vues

- **Lecteurs** — la vue par défaut. Une carte par système de fichiers de l’hôte monté dans le
  conteneur : une barre d’utilisation avec l’espace libre et utilisé, le type de système de
  fichiers, la taille et l’ancienneté de l’instantané le plus récent, et les actions
  Ouvrir/Analyser. Une carte n’analyse que son propre système de fichiers.
- **Compartimentage** — rectangles quasi carrés ; surface = taille, imbrication = hiérarchie.
  Cliquez pour descendre, utilisez le fil d’Ariane pour remonter, survolez pour une info-bulle.
- **Rayons de soleil / Stalactites / Bulles** — lectures radiale, empilée et en cercles imbriqués de la même hiérarchie.
- **Barres** — les 25 plus grosses entrées, avec bascule entre alloué et apparent.
- **Histogramme** — nombre de fichiers et volume par tranche de taille.
- **Extensions / Ancienneté / Propriétaires** — répartitions agrégées avec barres proportionnelles.
- **Docker** — cartes des conteneurs, tableau des montages et statistiques CPU/mémoire en direct.
- **Doublons** — fichiers aux métadonnées identiques, classés par espace gaspillé.
- **Comparaison** — choisissez un instantané de référence et voyez les chemins qui ont grossi, rétréci, été ajoutés ou supprimés.

## Panneau d’arborescence

Le panneau à côté du graphique affiche l’arborescence de tout l’instantané, toujours enracinée à la
racine d’où l’analyse est partie — et non au dossier dans lequel vous êtes descendu —, de sorte
que le chemin parcouru reste toujours visible et que la ligne de la portée actuelle est mise en
évidence. Les dossiers se déplient avec le chevron ; les lignes portent une icône de
fichier/dossier (les icônes de fichier sont teintées selon l’extension) au lieu d’une colonne de
type, et peuvent être triées par nom, alloué, apparent ou nombre d’éléments.

## Statistiques du lecteur

L’en-tête du panneau du graphique affiche le système de fichiers de l’instantané sélectionné : une
petite barre d’utilisation avec l’espace libre, le total et le pourcentage utilisé, pour lire un
compartimentage au regard du lecteur dont il provient.

## Modes de couleur

Colorez le compartimentage par **extension** ou par **taille**. Les superpositions de montages et
de conteneurs sont étiquetées pour que les montages bind et les volumes soient immédiatement
reconnaissables.

## Recherche et export

Le panneau de recherche filtre le sous-arbre actuel par nom, extension, type et plage de taille.
**Exporter** télécharge le sous-arbre au format CSV ou JSON.

## État partageable

La vue active, la portée, le mode de couleur et la requête de recherche sont encodés dans le
fragment de l’URL (`#view=icicle&scope=12&color=ext&q=log`), de sorte que n’importe quelle vue peut
être partagée par lien.
