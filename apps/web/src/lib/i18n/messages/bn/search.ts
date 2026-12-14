import type { Translation } from "../../translate.js";
import type en from "../en/search.js";

const search: Translation<typeof en> = {
  name: "নাম",
  namePlaceholder: "যা আছে…",
  extension: "এক্সটেনশন",
  kind: "ধরন",
  any: "যেকোনো",
  kinds: {
    file: "ফাইল",
    directory: "ফোল্ডার",
    symlink: "সিমলিংক",
    special: "বিশেষ",
  },
  minBytes: "সর্বনিম্ন বাইট",
  maxBytes: "সর্বোচ্চ বাইট",
  search: "খুঁজুন",
  searching: "খোঁজা হচ্ছে",
  searchingEllipsis: "খোঁজা হচ্ছে…",
  noMatches: "কোনো মিল নেই।",
  allocated: "বরাদ্দকৃত",
  apparent: "আপাত",
};

export default search;
