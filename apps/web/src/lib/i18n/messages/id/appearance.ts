import type { Translation } from "../../translate.js";
import type en from "../en/appearance.js";

const appearance: Translation<typeof en> = {
  colourTheme: "Tema warna",
  layout: "Tata letak",
  themes: {
    obsidian: "Permukaan hampir hitam dengan aksen teal.",
    midnight: "Permukaan biru dongker pekat dengan aksen biru sejuk.",
    nord: "Biru-abu arktik yang lembut dengan aksen embun beku.",
    amber: "Arang hangat dengan aksen keemasan.",
    paper: "Tema terang yang hangat dengan aksen oranye bakar.",
    terminal: "Hitam monokrom dan hijau fosfor.",
  },
  layouts: {
    floating: {
      name: "Mengambang",
      description: "Kanvas bertitik, kartu membulat, dan rel bergradasi.",
    },
    classic: { name: "Klasik", description: "Ruang kerja selebar layar dengan panel datar." },
  },
};

export default appearance;
