---
title: Erreurs
description: Chaque code d’erreur de mish, sa signification et comment le corriger.
---

Chaque échec de l’API renvoie la même enveloppe JSON :

```json
{
  "error": "forbidden_host",
  "message": "The Host header \"mish.lan\" is not in the allowed list. Add mish.lan to MISH_ALLOWED_HOSTS, or use * behind a proxy that rewrites Host.",
  "docs": "https://mish.example/errors/#forbidden_host"
}
```

- `error` est un code machine stable. Basez votre logique sur lui plutôt que sur le message.
- `message` explique ce qui s’est passé et nomme généralement la valeur en cause.
- `docs` renvoie vers la section ci-dessous correspondant à ce code.

Le lien `docs` provient de `MISH_DOCS_URL`. Par défaut, il pointe vers cette page sur GitHub ;
définissez-le sur votre site de documentation (par exemple `https://mish.example`) pour que les
liens ouvrent la page rendue. Une URL de page directe est également acceptée.

## Accès et authentification

### unauthorized

**401.** Aucun jeton Bearer, ou le jeton ne correspond pas à celui du serveur (`MISH_AUTH_TOKEN` ou
le `<dataDir>/auth-token` généré).

Envoyez `Authorization: Bearer <token>` sur chaque point de terminaison sauf `/api/v1/health`. Si
vous n’avez pas défini `MISH_AUTH_TOKEN`, mish en a généré un dans `<dataDir>/auth-token` ;
lisez-le avec `docker compose exec mish cat /data/auth-token`.

### forbidden_host

**403.** L’en-tête `Host` de la requête ne figure pas dans la liste d’autorisation. C’est la
protection contre le DNS rebinding : elle porte sur l’URL avec laquelle vous avez ouvert mish, pas
sur le chemin que vous analysez.

La liste d’autorisation contient toujours `localhost`, `127.0.0.1` et `[::1]`, plus chaque entrée
de `MISH_ALLOWED_HOSTS`, plus l’adresse d’écoute quand `MISH_BIND` est une IP précise. Une écoute
générique comme `0.0.0.0:9543` n’ajoute rien : les clients du réseau local sont donc refusés tant
que vous n’avez pas listé le nom ou l’IP qu’ils utilisent.

Ajoutez le nom d’hôte ou l’IP du navigateur à `MISH_ALLOWED_HOSTS`, sans schéma ni port :

```bash
MISH_ALLOWED_HOSTS=192.168.1.50,mish.lan
```

Utilisez `MISH_ALLOWED_HOSTS=*` quand un proxy inverse ou le routeur d’un magasin d’applications
réécrit `Host` ; le jeton Bearer et les vérifications d’Origin restent appliqués. Le message
d’erreur nomme l’hôte refusé.

### cross_site_request

**403.** La requête portait un `Sec-Fetch-Site` différent de `same-origin`/`none`. Les requêtes non
sûres ne sont acceptées que depuis l’interface de mish sur la même origine. Ouvrez l’interface
directement au lieu d’appeler l’API depuis le JavaScript d’un autre site.

### invalid_origin

**403.** L’en-tête `Origin` n’est pas une URL analysable. C’est généralement dû à un proxy qui
réécrit ou supprime des en-têtes. Vérifiez la configuration du proxy, ou définissez
`MISH_TRUST_PROXY=true` uniquement si ce proxy est digne de confiance pour définir les en-têtes de
transfert.

### cross_origin_request

**403.** L’hôte de `Origin` ne correspond pas au `Host` de la requête. Ouvrez l’interface sur le
même nom d’hôte que celui qui sert l’API. Derrière un proxy qui réécrit `Host`, ajoutez le nom
d’hôte public à `MISH_ALLOWED_HOSTS` et définissez `MISH_TRUST_PROXY=true`.

### unsupported_media_type

**415.** Une requête `POST`/`PUT`/`PATCH`/`DELETE` n’utilisait pas `Content-Type: application/json`.
Envoyez le type de contenu JSON, même pour un corps vide.

### rate_limited

**429.** Plus de 600 requêtes par minute depuis un même jeton, un même client transféré ou le
compartiment local. Patientez puis réessayez. Derrière un proxy, définissez `MISH_TRUST_PROXY=true`
pour que les compartiments soient propres à chaque client au lieu d’être partagés. Les compteurs
sont en mémoire et se réinitialisent au redémarrage.

### payload_too_large

**413.** Le corps de la requête dépasse `MISH_MAX_BODY_BYTES` (1 Mio par défaut). N’augmentez la
limite que si vous envoyez réellement des corps plus volumineux ; les analyses se lancent avec des
chemins, pas avec le contenu des fichiers.

## Validation des requêtes

### not_found

**404.** Aucune route ne correspond au chemin, ou l’identifiant d’analyse ou d’instantané n’existe
pas. Listez les analyses avec `GET /api/v1/scans` et utilisez un identifiant actuel.

### docker_disabled

**404.** L’intégration Docker est désactivée. Définissez `MISH_DOCKER=true` et assurez-vous que le
conteneur peut joindre le proxy de socket limité à GET à l’adresse `DOCKER_HOST`.

### invalid_json

**400.** Le corps de la requête n’est pas du JSON valide. Cherchez des virgules finales, des clés
sans guillemets ou un corps envoyé comme données de formulaire.

### invalid_roots

**400.** `roots` doit être un tableau de 1 à 32 chaînes non vides, d’au plus 4096 caractères
chacune. Envoyez les chemins du conteneur à analyser, par exemple `{ "roots": ["/host"] }`.

### invalid_cron

**400.** `cron` doit être une expression à 5 champs : minute heure jour-du-mois mois
jour-de-la-semaine. Par exemple, `0 3 * * *` s’exécute tous les jours à 03:00.

### invalid_enabled

**400.** `enabled` doit être un booléen, pas la chaîne `"true"`.

### invalid_export_format

**400.** Le paramètre de requête `format` de l’export doit valoir `csv` ou `json`.

### invalid_keep

**400.** `keep` doit être un nombre. C’est le nombre d’instantanés les plus récents à conserver
lors du nettoyage (GC).

### invalid_docker_overlay_request

**400.** `/api/v1/docker/overlay-contents` exige les deux paramètres de requête `scan` et
`container`.

## Moteur et analyses

### invalid_params

**400.** Le moteur a rejeté les paramètres de la requête. Le message nomme le problème précis :
- `scan roots are not configured; set MISH_ROOTS` — aucune racine utilisable n’est montée ; voir
  [configuration](/fr/configuration/).
- `root '…' is outside the configured MISH_ROOTS` — le chemin n’est pas sous une racine autorisée.
- `invalid root '…'` — le chemin n’existe pas ou ne peut pas être résolu dans le conteneur.
- `too many concurrent scans` — attendez qu’une analyse en cours se termine (la limite est de 4).
- `too many exclusions` ou `exclusion is longer than …` — réduisez le nombre ou la longueur des motifs.
- `docker integration is disabled` — définissez `MISH_DOCKER=true`.

### conflict

**409.** Le moteur est occupé ou l’opération entre en conflit avec une analyse active. Réessayez
une fois l’analyse terminée.

### unsupported_format

**422.** L’instantané a été écrit avec un format d’index que cette version ne prend pas en charge,
généralement après un retour à une version antérieure. Réanalysez le chemin ou supprimez l’ancien
instantané.

### method_not_found

**502.** Le moteur n’implémente pas une méthode appelée par le serveur, ce qui signifie que les
binaires du serveur et du moteur ne sont pas de la même version. Déployez des versions
correspondantes ; l’image du conteneur fournit les deux.

### parse_error

**502.** Le moteur a renvoyé une réponse que le serveur n’a pas pu analyser. Cherchez dans les
journaux du moteur un plantage ou des sorties entremêlées ; des versions serveur/moteur
incompatibles peuvent aussi en être la cause.

### invalid_request

**502.** Le serveur a envoyé au moteur une requête JSON-RPC mal formée. C’est un bogue ou une
incompatibilité de versions ; relevez les versions du serveur et du moteur avec
`GET /api/v1/version`, ainsi que les journaux.

### core_unavailable

**502.** Le serveur n’a pas pu joindre le démon du moteur via le socket Unix. Vérifiez que
`MISH_CORE_BIN` pointe vers le binaire `mish`, que `MISH_CORE_SOCKET` correspond au socket sur
lequel écoute le démon et que le répertoire de données est accessible en écriture. Un démon planté
est redémarré automatiquement ; cherchez `core exited; restarting` dans les journaux du conteneur.

### too_many_streams

**503.** Plus de `MISH_MAX_SSE` (32 par défaut) flux de progression sont ouverts. Fermez un autre
onglet d’analyse, ou augmentez `MISH_MAX_SSE`.

### scheduler_unavailable

**503.** Le serveur a démarré sans son planificateur. Redémarrez le serveur ; si le problème
persiste, signalez les versions du serveur et du moteur indiquées par `GET /api/v1/version`.

### internal_error

**500.** Une erreur inattendue du serveur. La réponse omet volontairement les détails ; lisez la
ligne du journal du serveur qui commence par `"level":"error"` et signalez-la avec la version
indiquée par `GET /api/v1/version`.

## Échecs de la CLI

### cli

`mish` affiche `error: <message>` et un lien `docs:` sur stderr, ou `{ "ok": false, "error": …,
"docs": … }` avec `--json`. Le message nomme l’étape en échec ; les causes courantes sont :
- **Instantané introuvable** — l’identifiant n’existe pas ou aucun instantané terminé n’est encore
  disponible. Lancez `mish snapshots list`, ou passez `--snapshot <id>`.
- **Répertoire de données illisible ou non accessible en écriture** — vérifiez `MISH_DATA_DIR`
  (par défaut `./data`) et ses permissions.
- **Racine ou exclusion invalide** — le chemin doit exister et se trouver sous `MISH_ROOTS` ; les
  globs doivent être analysables.
- **Moteur non démarré** — `mish daemon` doit écouter sur `MISH_CORE_SOCKET` pour les commandes
  qui font appel au démon.

La base du lien provient de `MISH_DOCS_URL`, la même variable que celle utilisée par le serveur.

## Démarrage et configuration

Ces messages sont écrits dans le journal du conteneur ou sur la sortie d’erreur du processus,
au lieu d’être renvoyés comme erreurs d’API.

### `could not persist API token to …`

Le répertoire de données n’est pas accessible en écriture. Montez un volume accessible en écriture
sur `MISH_DATA_DIR` (les fichiers compose utilisent `/data`) ou définissez vous-même
`MISH_AUTH_TOKEN`.

### `core spawn failed: …` or `core exited; restarting`

Le serveur ne parvient pas à démarrer le binaire du moteur. Vérifiez que `MISH_CORE_BIN` existe et
est exécutable, que le dossier du socket existe et que le processus dispose d’assez de mémoire. Le
serveur patiente puis réessaie, mais l’API reste sur `core_unavailable` tant que le démon ne tourne
pas.

### `no usable MISH_ROOTS; all scan requests will be rejected`

Aucune des racines configurées n’existe dans le conteneur. Définissez `MISH_ROOTS` sur un chemin
monté comme `/host`, et assurez-vous que le système de fichiers de l’hôte est monté en lecture
seule à cet emplacement.

### `MISH_DATA_DIR is empty`

Le moteur refuse de démarrer sans répertoire de données. Définissez `MISH_DATA_DIR` (compose
définit `/data`).

### Address already in use

Un autre processus occupe le port. Changez `MISH_PORT` (côté hôte) ou `MISH_BIND` (côté
conteneur), ou arrêtez l’autre processus.

## Voir aussi

- [Configuration](/fr/configuration/) pour chaque variable `MISH_*`.
- [Sécurité](/fr/security/) pour le modèle de jeton, de `Host` et de proxy.
- [Dépannage](/fr/troubleshooting/) pour des solutions classées par symptôme.
