import type { Translation } from "../../translate.js";
import type en from "../en/diff.js";

const diff: Translation<typeof en> = {
  baseline: "Baseline",
  baselineScan: "Pemindaian baseline",
  selectBaseline: "Pilih baseline",
  comparingSnapshots: "Membandingkan snapshot",
  comparing: "Membandingkan…",
  noCandidates: "Tidak ada pemindaian selesai lain untuk dibandingkan.",
  pickBaseline: "Pilih pemindaian baseline untuk dibandingkan.",
  before: "Sebelum",
  after: "Sesudah",
  delta: "Δ",
  added: "Ditambahkan",
  removed: "Dihapus",
  sections: {
    grown: "Bertambah",
    shrunk: "Berkurang",
    added: "Ditambahkan",
    removed: "Dihapus",
  },
  none: "Tidak ada.",
  path: "Jalur",
  size: "Ukuran",
  showingFirst: "Menampilkan {shown} pertama dari {total}.",
};

export default diff;
