import type { Translation } from "../../translate.js";
import type en from "../en/appearance.js";

const appearance: Translation<typeof en> = {
  colourTheme: "Thème de couleurs",
  layout: "Disposition",
  themes: {
    obsidian: "Surfaces presque noires avec une touche bleu-vert.",
    midnight: "Surfaces bleu marine profond avec une touche bleu froid.",
    nord: "Gris-bleu arctique feutré avec des touches givrées.",
    amber: "Anthracite chaud avec une touche dorée.",
    paper: "Thème clair et chaleureux avec une touche orange brûlé.",
    terminal: "Noir monochrome et vert phosphore.",
  },
  layouts: {
    floating: {
      name: "Flottante",
      description: "Canevas pointillé, cartes arrondies et barre latérale en dégradé.",
    },
    classic: {
      name: "Classique",
      description: "Espace de travail bord à bord avec des panneaux plats.",
    },
  },
};

export default appearance;
