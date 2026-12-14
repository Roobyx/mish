import type { Translation } from "../../translate.js";
import type en from "../en/appearance.js";

const appearance: Translation<typeof en> = {
  colourTheme: "রঙের থিম",
  layout: "লেআউট",
  themes: {
    obsidian: "টিল অ্যাকসেন্টসহ প্রায় কালো সারফেস।",
    midnight: "শীতল নীল অ্যাকসেন্টসহ গাঢ় নেভি সারফেস।",
    nord: "ফ্রস্ট অ্যাকসেন্টসহ হালকা আর্কটিক নীল-ধূসর।",
    amber: "সোনালি অ্যাকসেন্টসহ উষ্ণ চারকোল।",
    paper: "পোড়া-কমলা অ্যাকসেন্টসহ উষ্ণ লাইট থিম।",
    terminal: "একরঙা কালো আর ফসফর সবুজ।",
  },
  layouts: {
    floating: {
      name: "ফ্লোটিং",
      description: "ডটেড ক্যানভাস, গোল কোণের কার্ড আর গ্রেডিয়েন্ট রেল।",
    },
    classic: { name: "ক্লাসিক", description: "সমতল প্যানেলসহ প্রান্ত থেকে প্রান্ত পর্যন্ত ওয়ার্কস্পেস।" },
  },
};

export default appearance;
