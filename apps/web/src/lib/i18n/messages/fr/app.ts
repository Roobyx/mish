import type { Translation } from "../../translate.js";
import type en from "../en/app.js";

const app: Translation<typeof en> = {
  tagline: "analyseur de disque",
  views: {
    dashboard: {
      label: "Lecteurs",
      hint: "Systèmes de fichiers de l’hôte et leurs instantanés les plus récents",
    },
    treemap: {
      label: "Compartimentage",
      hint: "Carte proportionnelle à la surface de la portée actuelle",
    },
    sunburst: { label: "Rayons de soleil", hint: "Hiérarchie radiale de la portée actuelle" },
    icicle: { label: "Stalactites", hint: "Hiérarchie en couches de la portée actuelle" },
    bubble: { label: "Bulles", hint: "Bulles imbriquées pour la portée actuelle" },
    bars: { label: "Barres", hint: "Éléments les plus volumineux de la portée actuelle" },
    histogram: { label: "Histogramme", hint: "Répartition des tailles dans la portée" },
    heatmap: { label: "Carte thermique", hint: "Densité des dossiers dans la portée" },
    extensions: { label: "Extensions", hint: "Espace utilisé par type de fichier" },
    age: { label: "Ancienneté", hint: "Espace selon l’ancienneté de modification" },
    owners: { label: "Propriétaires", hint: "Espace par propriétaire de fichier" },
    docker: { label: "Docker", hint: "Empreinte des conteneurs en lecture seule" },
    duplicates: { label: "Doublons", hint: "Fichiers en double et l’espace qu’ils gaspillent" },
    diff: { label: "Comparaison", hint: "Comparer deux instantanés" },
    schedules: { label: "Planifications", hint: "Analyses récurrentes" },
    settings: { label: "Paramètres", hint: "État d’exécution, instantanés et apparence" },
  },
  groups: {
    overview: "Vue d’ensemble",
    analyze: "Analyser",
    insights: "Aperçus",
    operate: "Exploitation",
    system: "Système",
  },
  nav: {
    views: "Vues",
    open: "Ouvrir la navigation",
    close: "Fermer la navigation",
    readOnlyBadge: "RO",
  },
  header: {
    search: "Rechercher",
    searchHint: "Rechercher (Ctrl K)",
    newScan: "Nouvelle analyse",
    closeSearch: "Fermer la recherche",
  },
  summary: {
    truncated: "{size} · tronqué",
    nodes: { one: "{count} nœud", many: "{count} nœuds", other: "{count} nœuds" },
    buckets: { one: "{count} tranche", many: "{count} tranches", other: "{count} tranches" },
    containers: "conteneurs",
    duplicateFiles: "fichiers en double",
    snapshotDiff: "comparaison d’instantanés",
    cronJobs: "tâches cron",
  },
  breakdown: {
    extensions: "Extensions",
    extensionsGroup: "Extensions · {group}",
    age: "Ancienneté",
    owners: "Propriétaires",
  },
  dashboard: {
    subtitle:
      "Systèmes de fichiers de l’hôte montés en lecture seule, avec l’instantané le plus récent de chacun. Les analyses ne modifient jamais les fichiers qu’elles lisent.",
    filesystems: "Systèmes de fichiers",
    totalCapacity: "{size} de capacité totale",
    snapshots: "Instantanés",
    inProgress: "{count} en cours",
    allComplete: "tous terminés",
    latestIndex: "Dernier index",
    noSnapshotYet: "aucun instantané",
    coverage: "Couverture",
    coverageValue: "{covered}/{total}",
    coverageMeta: "systèmes de fichiers avec un instantané",
    mountedDrives: "Lecteurs montés",
  },
  docker: {
    subtitle:
      "Empreinte des conteneurs, images, volumes et montages. Tous les appels sont en lecture seule.",
    readOnly: "lecture seule",
    overlayTree: "Arborescence overlay du conteneur",
    closeTree: "Fermer le panneau d’arborescence",
    noTreeData: "Aucune donnée d’arborescence disponible pour ce nœud.",
  },
  schedules: {
    subtitle: "Exécuter des analyses récurrentes en lecture seule selon une expression cron.",
  },
  duplicates: {
    subtitle:
      "Fichiers présents plusieurs fois dans la portée actuelle, et l’espace qu’ils gaspillent.",
  },
  diff: {
    subtitle: "Comparer l’instantané sélectionné à une référence.",
  },
  empty: {
    title: "Aucun instantané sélectionné",
    body: "Lancez une analyse en lecture seule pour explorer l’utilisation du disque sur cet hôte.",
  },
  explore: {
    colourMode: "Mode de couleur",
    colourBySize: "Colorer les tuiles par taille",
    colourByExtension: "Colorer les tuiles par extension",
    size: "Taille",
    extension: "Extension",
    loadingView: "Chargement de la vue",
    loading: "Chargement…",
    loadingTiles: "Chargement des tuiles",
    loadingTilesEllipsis: "Chargement des tuiles…",
    loadingHierarchy: "Chargement de la hiérarchie",
    loadingHierarchyEllipsis: "Chargement de la hiérarchie…",
    loadingNodes: "Chargement des nœuds",
    loadingNodesEllipsis: "Chargement des nœuds…",
    loadingHeatmap: "Chargement de la carte thermique",
    loadingHeatmapEllipsis: "Chargement de la carte thermique…",
    loadingHistogram: "Chargement de l’histogramme",
    loadingHistogramEllipsis: "Chargement de l’histogramme…",
    loadingBreakdown: "Chargement de la répartition",
    loadingBreakdownEllipsis: "Chargement de la répartition…",
    noTiles: "Aucune tuile dans {scope}.",
    noChildren: "Aucun élément enfant dans {scope}.",
    noNodes: "Aucun nœud dans {scope}.",
    noData: "Aucune donnée dans {scope}.",
    noFilesOfType: "Aucun fichier de ce type dans {scope}.",
    treeWidth: "Largeur du panneau d’arborescence",
    resizeHint:
      "Faites glisser pour redimensionner l’arborescence · double-cliquez pour réinitialiser",
    tree: "Arborescence",
    loadingItems: "Chargement des éléments de la portée",
  },
  loadingSnapshot: "Chargement de l’instantané",
  loadingSnapshotEllipsis: "Chargement de l’instantané…",
  launcher: {
    subtitle: "Analyse en lecture seule d’un système de fichiers de l’hôte",
  },
  importedReport: {
    title: "Rapport importé",
    subtitle: "{type} · {view}",
  },
};

export default app;
