import type { Translation } from "../../translate.js";
import type en from "../en/launcher.js";

const launcher: Translation<typeof en> = {
  hint: "Le système de fichiers de l’hôte est monté en lecture seule dans {path}. Choisissez un lecteur ou un point de montage, ou saisissez un ou plusieurs chemins (un par ligne ou séparés par des virgules). Les analyses sont en lecture seule.",
  mountsLegend: "Lecteur / point de montage sur l’hôte",
  unknownFs: "système de fichiers inconnu",
  systemMount: "Point de montage système",
  selected: "Sélectionné",
  rootPaths: "Chemins racines",
  scan: "Analyser",
  scanning: "Analyse…",
  crossFs:
    "Inclure les autres systèmes de fichiers montés (sinon l’analyse s’arrête aux limites de montage)",
  exclude: "Chemins à exclure (globs, un par ligne ou séparés par des virgules)",
  starting: "Démarrage de l’analyse",
  startingEllipsis: "Démarrage de l’analyse…",
  needRoot: "Saisissez au moins un chemin racine.",
};

export default launcher;
