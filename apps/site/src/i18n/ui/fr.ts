// French landing strings.
import type { Translation } from "../types.js";
import type en from "./en.js";

const fr: Translation<typeof en> = {
  meta: {
    title: "mish — analyseur d’espace disque pour serveurs Linux",
    description:
      "Analysez un système de fichiers une fois, puis explorez-le sous forme de compartimentage interactif dans votre navigateur. Lecture seule, compatible Docker, JSON d’abord, conçu pour les serveurs.",
  },
  skipLink: "Aller au contenu",
  language: {
    label: "Langue",
    menuLabel: "Choisir une langue",
  },
  header: {
    homeLabel: "mish, accueil",
    primaryNav: "Principale",
    mobileNav: "Mobile",
    nav: {
      why: "Pourquoi",
      how: "Comment",
      views: "Vues",
      docs: "Docs",
    },
    getStarted: "Commencer",
    menu: "Menu",
  },
  copy: {
    button: "Copier",
    copied: "Copié",
    copiedStatus: "Copié dans le presse-papiers.",
    failed: "Sélectionner et copier",
    failedStatus: "Échec de la copie. Sélectionnez la commande et copiez-la manuellement.",
  },
  hero: {
    title: "Où est passé l’espace disque ?",
    lede: "Un analyseur d’espace disque en lecture seule. Indexez un système de fichiers une fois, puis parcourez-le dans un navigateur ; la surface correspond aux octets alloués, donc le plus gros dossier est le plus gros bloc.",
    ctaDocker: "Lancer avec Docker",
    ctaViews: "Voir les vues",
    trust: "Lecture seule par conception. {license}.",
    factsLabel: "Caractéristiques",
    facts: {
      folderSizes: { label: "tailles de dossiers", note: "une seule colonne lue" },
      scanMemory: { label: "mémoire d’analyse", note: "écrit en flux sur disque" },
      telemetry: { label: "appels de télémétrie", note: "hors ligne par défaut" },
    },
  },
  map: {
    crumbsLabel: "Chemin dans l’instantané",
    root: "instantané",
    sampleTag: "Instantané d’exemple",
    path: "Chemin",
    allocated: "Alloué",
    items: "Éléments",
    canvasLabel: "Compartimentage de l’instantané d’exemple",
    legendLabel: "Légende des couleurs",
    hint: "Ouvrez un bloc pour descendre d’un niveau.",
    back: "Remonter d’un niveau",
    caption:
      "Une carte fonctionnelle d’un instantané d’exemple. Le client applique la même règle : la surface correspond aux octets alloués.",
    blockOpen: "{name} {size}, {items} éléments. Ouvrir {path}.",
    blockSelect: "{name} {size}, {items} éléments. Sélectionner {path}.",
    selected: "{path} sélectionné, {size}. Pas de détail plus fin dans cet exemple.",
    opened: "{path} ouvert. {count} entrées.",
    kinds: {
      containers: "Conteneurs",
      volumes: "Volumes",
      images: "Images",
      cache: "Cache",
      logs: "Journaux",
      system: "Système",
      home: "Personnel",
      data: "Données",
      other: "Autre",
    },
  },
  statement: {
    titleLine1: "La surface, ce sont les octets.",
    titleLine2: "Rien d’autre.",
    body1:
      "Un dossier deux fois plus gros occupe deux fois plus de surface. Pas de camembert qui flatte les petits dossiers, pas de top 10 qui cache la longue traîne.",
    body2:
      "La carte, c’est l’index dessiné. Lisez un bloc d’un coup d’œil, ou ouvrez-le et continuez à descendre. Les chiffres ne quittent jamais l’arborescence.",
  },
  howItWorks: {
    title: "Analysez une fois. Puis n’attendez plus.",
    lede: "Le moteur d’analyse fonctionne en flux. L’index est un ensemble de fichiers plats. Les requêtes sont des lectures, pas des parcours.",
    artifactLabel: "Artefact {title}",
    more: "Lire l’architecture",
    steps: {
      scan: {
        title: "Analyser",
        copy: "Le moteur parcourt l’arborescence en préordre et écrit les nœuds en flux sur le disque. La mémoire suit la profondeur, pas le nombre de fichiers. Les fichiers liés en dur ne sont comptés qu’une fois.",
      },
      index: {
        title: "Indexer",
        copy: "Un instantané tient en quatre fichiers plats : un manifeste, des nœuds de taille fixe, les noms concaténés et une colonne de tailles de sous-arbres. Le total d’un dossier coûte une lecture, pas une requête récursive.",
      },
      explore: {
        title: "Explorer",
        copy: "Le démon sert des tuiles limitées en profondeur via un socket Unix. Le navigateur reçoit les rectangles qu’il peut dessiner, jamais cinquante millions de lignes. Chaque commande et chaque point de terminaison parle JSON.",
      },
    },
  },
  views: {
    title: "Le même instantané, lu de six façons.",
    lede: "Toutes les vues partagent la même sélection. Changez la portée dans l’une, les autres suivent. Aucune vue ne recharge l’arborescence.",
    tabsLabel: "Vues",
    sampleMeta: "Instantané d’exemple, {size}",
    guide: "Guide de l’interface web",
    also: "Également dans le client : histogramme, répartition par extension, ancienneté et propriétaire, doublons potentiels et comparaison d’instantanés.",
    itemCount: "{count} éléments",
    /** Upper case. */
    barsHeading: "TOP 6 PAR TAILLE ALLOUÉE",
    /** Upper case. */
    containersHeading: "CONTENEURS",
    /** Upper case. */
    sample: "EXEMPLE",
    items: {
      treemap: {
        name: "Compartimentage",
        blurb:
          "La surface correspond aux octets alloués. Cliquez sur un bloc pour descendre ; le fil d’Ariane permet de remonter.",
      },
      sunburst: {
        name: "Rayons de soleil",
        blurb:
          "La même hiérarchie sur un axe radial. La profondeur se lit d’un coup d’œil, les tailles exactes non.",
      },
      icicle: {
        name: "Stalactites",
        blurb:
          "Une rangée par niveau de profondeur : un chemin se lit comme une ligne droite de la racine au fichier.",
      },
      bubble: {
        name: "Bulles",
        blurb:
          "Des cercles imbriqués pour les plus grosses entrées. Une lecture rapide de ce qui domine l’arborescence.",
      },
      bars: {
        name: "Barres",
        blurb:
          "Les 25 plus grosses entrées, classées. Basculez entre taille allouée et taille apparente.",
      },
      docker: {
        name: "Docker",
        blurb:
          "Tailles des conteneurs, images et volumes, avec CPU et mémoire en direct via un socket limité à GET.",
      },
    },
  },
  metrics: {
    /** Upper case. Short label before a CPU percentage. */
    cpu: "CPU {value}",
    /** Upper case. Short label before a memory size. */
    mem: "MÉM {value}",
  },
  docker: {
    title: "Les plus gros dossiers sont dans les conteneurs.",
    body1:
      "mish lit les tailles des conteneurs, images et volumes depuis l’API Docker Engine et projette les montages sur l’instantané. Un volume n’est plus un chiffre mystérieux dans le compartimentage.",
    body2:
      "Le socket est limité à GET, via un proxy. L’application n’obtient jamais d’accès en écriture à Docker, et les vues Docker s’affichent comme indisponibles en l’absence de socket. Tout le reste continue de fonctionner.",
    tag: "GET uniquement",
    link: "Intégration Docker",
    cardLabel: "Vue des conteneurs d’exemple",
    cardTitle: "Conteneurs",
    cardTag: "Exemple",
    noMounts: "aucun",
  },
  install: {
    title: "Trois commandes. Puis ouvrez la carte.",
    lede: "Le fichier compose compile le moteur Rust, l’API et le client web, monte l’hôte en lecture seule et démarre un proxy Docker limité à GET.",
    requirements: {
      os: {
        label: "OS",
        value: "Linux. Le moteur d’analyse portable se compile aussi sous macOS et Windows.",
      },
      runtime: { label: "Environnement", value: "Docker Engine avec Compose v2." },
      access: {
        label: "Accès",
        value: "Root ou CAP_DAC_READ_SEARCH pour analyser tout le système de fichiers.",
      },
    },
    note: "Ouvrez {url} et appuyez sur Analyser. Commencez par {var} ou {home} ; une analyse complète de {root} dure aussi longtemps que le disque l’exige.",
    terminal: "Terminal",
    commandsLabel: "Commandes d’installation",
    links: {
      zip: "Télécharger le .zip",
      portainer: "Stack Portainer",
      source: "Depuis les sources",
      cli: "Référence CLI",
    },
  },
  trust: {
    title: "Ce qu’il ne fera pas.",
    items: {
      readOnly: {
        title: "Lecture seule",
        copy: "Aucune suppression, aucun déplacement, aucune modification. Les seules écritures vont dans son propre répertoire de données.",
      },
      telemetry: {
        title: "Aucune télémétrie",
        copy: "Aucun appel externe à l’exécution. Il fonctionne même sans réseau.",
      },
      docker: {
        title: "Docker en GET uniquement",
        copy: "L’application passe par un proxy de socket qui n’autorise que GET. Elle n’obtient jamais d’accès en écriture.",
      },
      paths: {
        title: "Chemins validés",
        copy: "Les chemins de l’API sont vérifiés par rapport aux racines indexées. Toute sortie de ces racines est refusée.",
      },
    },
    note: "Pas d’authentification en v1. Écoutez sur localhost ou placez-le derrière TLS.",
    link: "Détails de sécurité",
  },
  faq: {
    title: "Les questions des administrateurs.",
    lede: "Ici, les réponses courtes. La documentation donne les longues, permissions et modes de défaillance compris.",
    more: "Dépannage",
    items: {
      changes: {
        q: "mish modifie-t-il quoi que ce soit sur le disque ?",
        a: "Non. Il ne supprime, ne déplace ni ne modifie jamais les fichiers analysés, et la v1 n’expose aucune opération destructrice. Les instantanés sont écrits dans son propre répertoire de données, et nulle part ailleurs.",
      },
      memory: {
        q: "Combien de mémoire une analyse utilise-t-elle ?",
        a: "Le moteur écrit les nœuds en flux sur le disque avec un état proportionnel à la profondeur, pas au nombre de fichiers. L’objectif de conception est de rester sous 512 Mo pour 50 millions de fichiers, et sous 1 Go pour toute la pile. Mesurez votre propre arborescence avant une analyse de 50 millions de fichiers.",
      },
      root: {
        q: "Ai-je besoin d’être root ?",
        a: "Pour analyser tout le système de fichiers, oui, ou CAP_DAC_READ_SEARCH. Monter un chemin plus restreint en lecture seule fonctionne sans accès étendu.",
      },
      rootless: {
        q: "Que se passe-t-il avec Docker rootless ou Podman ?",
        a: "Les vues Docker s’affichent comme indisponibles. Le moteur d’analyse, l’index et toutes les autres vues continuent de fonctionner. Docker est facultatif.",
      },
      auth: {
        q: "Y a-t-il une authentification ?",
        a: "Pas en v1. Liez-le à localhost ou placez-le derrière un proxy inverse avec TLS. N’exposez pas directement le port 9543 sur Internet.",
      },
      platforms: {
        q: "Quelles plateformes sont prises en charge ?",
        a: "Linux est la cible principale et dispose du chemin rapide. Le moteur d’analyse portable se compile sous macOS et Windows ; c’est le chemin Linux qui est optimisé.",
      },
      update: {
        q: "Comment mettre à jour ?",
        a: "Lancez git pull, puis docker compose up -d --build. Les instantanés restent dans le volume mish-data.",
      },
      scripts: {
        q: "Puis-je l’interroger depuis des scripts ?",
        a: "Oui. Chaque commande CLI produit du JSON avec --json, et le démon expose un socket JSON-RPC versionné. L’API REST le reflète pour le client web.",
      },
    },
  },
  footer: {
    title: "Pointez-le vers un disque.",
    srTitle: "Pied de page du site",
    tagline: "Un index de disque rapide et sans interface, à parcourir dans un navigateur.",
    colophon: "Composé en Supreme et Azeret Mono. Construit avec Rust, Bun, Svelte et Astro.",
    groups: {
      product: {
        title: "Produit",
        links: { why: "Pourquoi", views: "Vues", install: "Installer" },
      },
      docs: {
        title: "Docs",
        links: {
          overview: "Vue d’ensemble",
          gettingStarted: "Prise en main",
          installation: "Installation",
          webUi: "Interface web",
        },
      },
      reference: {
        title: "Référence",
        links: { cli: "CLI", api: "API", architecture: "Architecture", security: "Sécurité" },
      },
      project: {
        title: "Projet",
        links: {
          github: "GitHub",
          changelog: "Journal des modifications",
          license: "Licence",
          issues: "Tickets",
        },
      },
    },
  },
  notFound: {
    title: "Page introuvable",
    description:
      "Ce chemin ne figure pas dans l’index de mish. Revenez à la carte ou ouvrez la documentation.",
    heading: "Ce chemin ne figure pas dans l’index.",
    lede: "La page demandée n’est pas dans cet instantané. La carte est toujours là, et la documentation couvre chaque vue, commande et point de terminaison.",
    back: "Retour à la carte",
    docs: "Ouvrir la documentation",
  },
};

export default fr;
