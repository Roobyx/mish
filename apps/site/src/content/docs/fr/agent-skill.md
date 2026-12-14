---
title: Skill pour agents
description: Piloter mish en toute sécurité depuis un agent IA — JSON d’abord et lecture seule.
---

`skills/mish/` est une Skill à part entière qui permet aux agents d’examiner l’utilisation du disque en toute sécurité.

## Quand l’utiliser

- Un disque est plein ou presque plein.
- « Qu’est-ce qui occupe de l’espace sous `/var` ? »
- Audits de l’espace disque Docker (tailles et montages des conteneurs, images et volumes).
- Fichiers volumineux et anciens (obsolètes), candidats au nettoyage.

## Flux de travail de base

```bash
mish scan /var --json
mish du /var --depth 3 --json
mish top /var -n 50 --json
mish find /var --size +1G --mtime -180d --json
mish docker --json
```

Passez toujours `--json` quand la sortie alimente une autre étape. Consultez le `reference.md` de la
skill pour chaque commande et point de terminaison, et `examples.md` pour des recettes par tâche.

## Sécurité

- **Lecture seule.** mish ne supprime ni ne déplace jamais de fichiers, et n’expose aucune opération destructrice.
- Ne lancez jamais de nettoyage destructeur (`rm`, `docker prune`) à partir des résultats sans
  confirmation explicite d’un humain. Signalez les candidats ; laissez un humain agir.
- Respectez les exclusions configurées et les racines indexées.
