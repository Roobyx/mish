import type { Translation } from "../../translate.js";
import type en from "../en/appearance.js";

const appearance: Translation<typeof en> = {
  colourTheme: "Tema de color",
  layout: "Diseño",
  themes: {
    obsidian: "Superficies casi negras con un acento verde azulado.",
    midnight: "Superficies azul marino profundo con un acento azul frío.",
    nord: "Gris azulado ártico apagado con acentos escarchados.",
    amber: "Carbón cálido con un acento dorado.",
    paper: "Tema claro cálido con un acento naranja tostado.",
    terminal: "Monocromo negro y verde fósforo.",
  },
  layouts: {
    floating: {
      name: "Flotante",
      description: "Lienzo punteado, tarjetas redondeadas y un riel con degradado.",
    },
    classic: {
      name: "Clásico",
      description: "Área de trabajo de borde a borde con paneles planos.",
    },
  },
};

export default appearance;
