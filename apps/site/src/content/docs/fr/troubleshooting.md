---
title: Dépannage
description: Résoudre une vue Docker vide, un port déjà utilisé, une analyse en échec et un instantané manquant.
---

Chaque erreur d’API a un code stable, un message lisible et un lien vers la solution. La liste
complète se trouve dans [Erreurs](/fr/errors/) ; cette page couvre les cas courants, classés par
symptôme.

## La vue Docker est vide

Le socket Docker est injoignable. Vérifiez que `docker-socket-proxy` est en cours d’exécution et
que `DOCKER_HOST` pointe vers lui (`tcp://docker-socket-proxy:2375`). La prise en charge de Docker
rootless et de Podman est assurée au mieux.

## Des fichiers manquent dans les analyses

Le moteur n’a pas la permission de lecture sur certains dossiers. Exécutez-le en root ou accordez
`CAP_DAC_READ_SEARCH`. Les entrées illisibles sont enregistrées comme erreurs et l’analyse
continue ; vérifiez le compteur `errors` de l’instantané.

## Le moteur apparaît comme « idle »

Le serveur ne s’est pas encore connecté au démon. Vérifiez que `MISH_CORE_SOCKET` correspond au
socket sur lequel écoute le démon, et que `MISH_CORE_BIN` pointe vers le binaire `mish`.

## Le port du site est déjà utilisé

Attribuez à `MISH_SITE_PORT` un port libre sur l’hôte (le port canonique est 3000).

## Les tailles diffèrent de celles de `du`

Par défaut, mish indique la taille **allouée** (`st_blocks * 512`) et ne compte qu’une fois les
liens physiques. Comparez avec `du` (également alloué, tenant compte des liens physiques) plutôt
qu’avec `du --apparent-size`. Les fichiers creux indiquent les deux mesures.

## Réinitialiser l’index

Arrêtez la pile et supprimez le volume de données, puis relancez l’analyse. mish ne touche jamais
aux fichiers analysés.
