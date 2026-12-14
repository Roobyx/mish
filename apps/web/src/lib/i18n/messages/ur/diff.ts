import type { Translation } from "../../translate.js";
import type en from "../en/diff.js";

const diff: Translation<typeof en> = {
  baseline: "بیس لائن",
  baselineScan: "بیس لائن اسکین",
  selectBaseline: "بیس لائن منتخب کریں",
  comparingSnapshots: "اسنیپ شاٹس کا موازنہ ہو رہا ہے",
  comparing: "موازنہ ہو رہا ہے…",
  noCandidates: "موازنے کے لیے کوئی دوسرا مکمل اسکین موجود نہیں۔",
  pickBaseline: "موازنے کے لیے بیس لائن اسکین منتخب کریں۔",
  before: "پہلے",
  after: "بعد میں",
  delta: "Δ",
  added: "شامل",
  removed: "ہٹایا گیا",
  sections: {
    grown: "بڑھے",
    shrunk: "گھٹے",
    added: "شامل کیے گئے",
    removed: "ہٹائے گئے",
  },
  none: "کچھ نہیں۔",
  path: "پاتھ",
  size: "سائز",
  showingFirst: "{total} میں سے پہلے {shown} دکھائے جا رہے ہیں۔",
};

export default diff;
