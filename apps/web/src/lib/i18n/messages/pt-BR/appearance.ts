import type { Translation } from "../../translate.js";
import type en from "../en/appearance.js";

const appearance: Translation<typeof en> = {
  colourTheme: "Tema de cores",
  layout: "Layout",
  themes: {
    obsidian: "Superfícies quase pretas com destaque verde-azulado.",
    midnight: "Superfícies azul-marinho profundo com destaque azul frio.",
    nord: "Azul-acinzentado ártico suave com destaques gelados.",
    amber: "Carvão quente com destaque dourado.",
    paper: "Tema claro e quente com destaque laranja queimado.",
    terminal: "Monocromático preto e verde fósforo.",
  },
  layouts: {
    floating: {
      name: "Flutuante",
      description: "Tela pontilhada, cartões arredondados e uma barra com gradiente.",
    },
    classic: {
      name: "Clássico",
      description: "Área de trabalho de ponta a ponta com painéis planos.",
    },
  },
};

export default appearance;
