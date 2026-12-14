import type { Translation } from "../../translate.js";
import type en from "../en/launcher.js";

const launcher: Translation<typeof en> = {
  hint: "Sistem file host dipasang hanya-baca di {path}. Pilih drive atau mount, atau ketik satu atau beberapa jalur (satu per baris, atau dipisahkan koma). Pemindaian bersifat hanya-baca.",
  mountsLegend: "Drive / mount di host",
  unknownFs: "sistem file tidak dikenal",
  systemMount: "Titik mount sistem",
  selected: "Dipilih",
  rootPaths: "Jalur root",
  scan: "Pindai",
  scanning: "Memindai…",
  crossFs:
    "Sertakan sistem file lain yang dipasang (jika tidak, pemindaian berhenti di batas mount)",
  exclude: "Kecualikan jalur (glob, satu per baris atau dipisahkan koma)",
  starting: "Memulai pemindaian",
  startingEllipsis: "Memulai pemindaian…",
  needRoot: "Masukkan setidaknya satu jalur root.",
};

export default launcher;
