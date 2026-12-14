import type { Translation } from "../../translate.js";
import type en from "../en/settings.js";

const settings: Translation<typeof en> = {
  intro: "État d’exécution et gestion des instantanés.",
  runtime: {
    title: "Exécution",
    status: "état",
    apiServer: "Serveur d’API",
    unreachable: "injoignable",
    connecting: "connexion…",
    protocolUptime: "protocole v{protocol} · actif depuis {uptime}",
    waitingHealth: "En attente de la première réponse d’état.",
    scanCore: "Moteur d’analyse",
    connected: "connecté",
    idle: "inactif",
    unknown: "inconnu",
    noHealth: "Aucune information d’état pour le moment.",
    access: "Accès",
    readOnly: "lecture seule",
    privacy: "Aucune télémétrie · les instantanés restent sur cet hôte.",
  },
  appearance: {
    title: "Apparence",
    storedHere: "enregistré dans ce navigateur",
  },
  manage: {
    title: "Gestion des analyses",
    selectAll: "Tout sélectionner",
    exportCsv: "Exporter en CSV",
    exportCsvHint: "Sélectionnez exactement un instantané terminé pour l’exporter en CSV",
    gc: "GC · garder 3",
    gcHint: "Supprimer tous les instantanés sauf les 3 plus récents",
    empty:
      "Aucun instantané pour le moment. Lancez-en un avec <strong>+ Nouvelle analyse</strong> dans l’en-tête.",
    select: "Sélectionner",
    selectRoot: "Sélectionner {root}",
    root: "Racine",
    state: "État",
    time: "Heure",
    size: "Taille",
    items: "Éléments",
    actions: "Actions",
    filesDirs: "{files} · {dirs}",
    exportAsCsv: "Exporter en CSV",
    exportRootAsCsv: "Exporter {root} en CSV",
    exported: "{root} exporté en CSV",
    deleted: {
      one: "{count} instantané supprimé.",
      many: "{count} instantanés supprimés.",
      other: "{count} instantanés supprimés.",
    },
    gcRemoved: {
      one: "Le nettoyage a supprimé {count} instantané.",
      many: "Le nettoyage a supprimé {count} instantanés.",
      other: "Le nettoyage a supprimé {count} instantanés.",
    },
    hint: "La suppression d’un instantané efface son index et ses manifestes. Les fichiers analysés ne sont jamais modifiés.",
    completedAvailable: {
      one: "{count} instantané terminé disponible.",
      many: "{count} instantanés terminés disponibles.",
      other: "{count} instantanés terminés disponibles.",
    },
  },
  confirmDelete: {
    title: "Supprimer des instantanés",
    subtitle: "Les fichiers analysés ne sont jamais modifiés.",
    body: {
      one: "Supprimer {count} instantané ? L’index et les manifestes sont retirés du répertoire de données.",
      many: "Supprimer {count} instantanés ? L’index et les manifestes sont retirés du répertoire de données.",
      other:
        "Supprimer {count} instantanés ? L’index et les manifestes sont retirés du répertoire de données.",
    },
    deleting: "Suppression…",
  },
  confirmGc: {
    title: "Nettoyage",
    subtitle: "Conserver les 3 instantanés les plus récents.",
    body: "Supprimer tous les instantanés sauf les 3 plus récents ? Les fichiers analysés ne sont jamais modifiés.",
    collecting: "Nettoyage…",
    run: "Lancer le GC",
  },
  language: {
    hint: "Détectée à partir de votre navigateur jusqu’à ce que vous en choisissiez une.",
  },
  uptime: {
    minutes: "{m} min",
    hoursMinutes: "{h} h {m} min",
    daysHours: "{d} j {h} h",
  },
};

export default settings;
