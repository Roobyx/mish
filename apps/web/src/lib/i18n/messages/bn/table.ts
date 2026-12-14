import type { Translation } from "../../translate.js";
import type en from "../en/table.js";

const table: Translation<typeof en> = {
  name: "নাম",
  allocated: "বরাদ্দকৃত",
  apparent: "আপাত",
  items: "আইটেম",
  loadingFolders: "ফোল্ডারগুলো লোড হচ্ছে",
  loadingFolder: "ফোল্ডার লোড হচ্ছে",
  loadingCount: { one: "{count}টি ফোল্ডার লোড হচ্ছে…", other: "{count}টি ফোল্ডার লোড হচ্ছে…" },
  collapse: "সংকুচিত করুন",
  expand: "প্রসারিত করুন",
  docker: "docker",
  error: "ত্রুটি",
  noSnapshot: "ট্রি দেখতে একটি স্ন্যাপশট নির্বাচন করুন।",
  empty: "এই স্ন্যাপশটে কোনো আইটেম নেই।",
};

export default table;
