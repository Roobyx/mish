/** Theme and layout descriptions. Theme names are brand-like and stay untranslated. */
export default {
  colourTheme: "Color theme",
  layout: "Layout",
  themes: {
    obsidian: "Near-black surfaces with a teal accent.",
    midnight: "Deep navy surfaces with a cool blue accent.",
    nord: "Muted arctic blue-gray with frost accents.",
    amber: "Warm charcoal with a golden accent.",
    paper: "Warm light theme with a burnt-orange accent.",
    terminal: "Monochrome black and phosphor green.",
  },
  layouts: {
    floating: {
      name: "Floating",
      description: "Dotted canvas, rounded cards and a gradient rail.",
    },
    classic: { name: "Classic", description: "Edge-to-edge workspace with flat panels." },
  },
} as const;
