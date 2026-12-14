import type { Translation } from "../../translate.js";
import type en from "../en/table.js";

const table: Translation<typeof en> = {
  name: "نام",
  allocated: "مختص",
  apparent: "ظاہری",
  items: "آئٹمز",
  loadingFolders: "فولڈرز لوڈ ہو رہے ہیں",
  loadingFolder: "فولڈر لوڈ ہو رہا ہے",
  loadingCount: {
    one: "{count} فولڈر لوڈ ہو رہا ہے…",
    other: "{count} فولڈرز لوڈ ہو رہے ہیں…",
  },
  collapse: "سکیڑیں",
  expand: "پھیلائیں",
  docker: "docker",
  error: "خرابی",
  noSnapshot: "ٹری دیکھنے کے لیے کوئی اسنیپ شاٹ منتخب کریں۔",
  empty: "اس اسنیپ شاٹ میں کوئی آئٹم نہیں۔",
};

export default table;
