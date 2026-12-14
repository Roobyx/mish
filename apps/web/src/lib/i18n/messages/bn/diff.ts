import type { Translation } from "../../translate.js";
import type en from "../en/diff.js";

const diff: Translation<typeof en> = {
  baseline: "বেসলাইন",
  baselineScan: "বেসলাইন স্ক্যান",
  selectBaseline: "বেসলাইন নির্বাচন করুন",
  comparingSnapshots: "স্ন্যাপশট তুলনা করা হচ্ছে",
  comparing: "তুলনা করা হচ্ছে…",
  noCandidates: "তুলনা করার মতো অন্য কোনো সম্পন্ন স্ক্যান নেই।",
  pickBaseline: "তুলনার জন্য একটি বেসলাইন স্ক্যান নির্বাচন করুন।",
  before: "আগে",
  after: "পরে",
  delta: "Δ",
  added: "যোগ হয়েছে",
  removed: "সরানো হয়েছে",
  sections: {
    grown: "বেড়েছে",
    shrunk: "কমেছে",
    added: "যোগ হয়েছে",
    removed: "সরানো হয়েছে",
  },
  none: "কিছুই নেই।",
  path: "পাথ",
  size: "আকার",
  showingFirst: "{total}টির মধ্যে প্রথম {shown}টি দেখানো হচ্ছে।",
};

export default diff;
