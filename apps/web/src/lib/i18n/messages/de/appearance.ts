import type { Translation } from "../../translate.js";
import type en from "../en/appearance.js";

const appearance: Translation<typeof en> = {
  colourTheme: "Farbschema",
  layout: "Layout",
  themes: {
    obsidian: "Fast schwarze Flächen mit petrolfarbenem Akzent.",
    midnight: "Tiefblaue Flächen mit kühlem blauem Akzent.",
    nord: "Gedämpftes arktisches Blaugrau mit frostigen Akzenten.",
    amber: "Warmes Anthrazit mit goldenem Akzent.",
    paper: "Warmes helles Design mit gebranntem Orange als Akzent.",
    terminal: "Monochromes Schwarz und Phosphorgrün.",
  },
  layouts: {
    floating: {
      name: "Schwebend",
      description: "Gepunktete Arbeitsfläche, abgerundete Karten und eine Leiste mit Farbverlauf.",
    },
    classic: { name: "Klassisch", description: "Randlose Arbeitsfläche mit flachen Bereichen." },
  },
};

export default appearance;
