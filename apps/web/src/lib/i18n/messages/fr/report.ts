import type { Translation } from "../../translate.js";
import type en from "../en/report.js";

const report: Translation<typeof en> = {
  types: {
    image: "Image de graphique",
    tree: "Journal d’arborescence",
    mixed: "Rapport mixte",
  },
  menu: {
    triggerTitle: "Exporter ou importer un rapport .mish",
    export: "Exporter",
    reports: "Rapports",
    exportReport: "Exporter le rapport",
    imageHint: "Enregistrer le graphique actuel en tant que rapport image SVG .mish",
    imageUnavailable: "Disponible dans les vues graphiques",
    mixedHint:
      "Enregistrer le SVG du graphique et le journal d’arborescence dans un seul rapport .mish",
    mixedUnavailable: "Disponible dans les vues graphiques avec un instantané sélectionné",
    treeHint: "Enregistrer l’arborescence de la portée actuelle en tant que rapport journal .mish",
    treeUnavailable: "Sélectionnez d’abord un instantané",
    import: "Importer un rapport…",
    working: "Traitement…",
    saved: "{fileName} enregistré",
    opened: "{fileName} ouvert",
  },
  viewer: {
    type: "Type",
    view: "Vue",
    created: "Créé",
    snapshot: "Instantané",
    scope: "Portée",
    imageAlt: "Rapport image de la vue {view}",
    imageSize: "{width} × {height} px · SVG",
    tree: "Arborescence",
    nodes: { one: "{count} nœud", many: "{count} nœuds", other: "{count} nœuds" },
    nodesShowing: {
      one: "{count} nœud · {shown} affiché(s)",
      many: "{count} nœuds · {shown} affichés",
      other: "{count} nœuds · {shown} affichés",
    },
    showLog: "Afficher le journal",
    hideLog: "Masquer le journal",
    logTruncated:
      "Aperçu du journal tronqué ; le journal complet se trouve dans le fichier du rapport.",
    moreNodes: {
      one: "{count} nœud supplémentaire non affiché.",
      many: "{count} nœuds supplémentaires non affichés.",
      other: "{count} nœuds supplémentaires non affichés.",
    },
    kinds: {
      file: "fichier",
      directory: "dossier",
      symlink: "lien symbolique",
      special: "spécial",
    },
  },
  errors: {
    fieldString: "Le champ « {field} » du rapport doit être une chaîne.",
    fieldNumber: "Le champ « {field} » du rapport doit être un nombre >= {min}.",
    fieldDate: "Le champ « {field} » du rapport n’est pas une date valide.",
    fieldObject: "Le champ « {field} » du rapport doit être un objet.",
    treeTooDeep: "L’arborescence du rapport est trop profonde.",
    treeNodeObject: "Un nœud de l’arborescence du rapport doit être un objet.",
    unknownKind: "Type de nœud inconnu « {kind} ».",
    treeTooManyNodes: "L’arborescence du rapport contient trop de nœuds.",
    treeChildrenArray:
      "Les enfants d’un nœud de l’arborescence du rapport doivent être un tableau.",
    unsafeSvg: "L’image du rapport contient du contenu SVG non sûr.",
    externalResource: "L’image du rapport fait référence à une ressource externe.",
    svgOnly: "Seuls les rapports image au format SVG sont pris en charge.",
    svgSize: "Le SVG de l’image du rapport est vide ou trop volumineux.",
    invalidSvg: "L’image du rapport n’est pas un SVG valide.",
    imageTooLarge: "Les dimensions de l’image du rapport sont trop grandes.",
    imageCount: "Le rapport doit contenir entre {min} et {max} images.",
    empty: "Le rapport est vide.",
    invalidJson: "Le rapport n’est pas un JSON valide.",
    notObject: "Le rapport doit être un objet JSON.",
    notMish: "Ce fichier n’est pas un rapport mish.",
    unsupportedVersion: "Version de rapport non prise en charge « {version} ».",
    unknownType: "Type de rapport inconnu « {type} ».",
    tooLarge: "Le rapport dépasse {max} Mo.",
    readFailed: "Impossible de lire le rapport.",
    detail: "{message}",
    noChartArea: "Le graphique n’a aucune zone visible à exporter.",
  },
};

export default report;
