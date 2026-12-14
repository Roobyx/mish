import type { PartialTranslation } from "../../translate.js";
import type { EnglishMessages } from "../en/index.js";

/** British English overlay: only the strings that differ from US English. */
const messages: PartialTranslation<EnglishMessages> = {
  app: {
    tagline: "disk analyser",
    groups: {
      analyze: "Analyse",
    },
    explore: {
      colourMode: "Colour mode",
      colourBySize: "Colour tiles by size",
      colourByExtension: "Colour tiles by extension",
    },
  },
  appearance: {
    colourTheme: "Colour theme",
    themes: {
      nord: "Muted arctic blue-grey with frost accents.",
    },
  },
  scanState: {
    cancelled: "Cancelled",
  },
};

export default messages;
