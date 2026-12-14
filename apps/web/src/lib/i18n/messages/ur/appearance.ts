import type { Translation } from "../../translate.js";
import type en from "../en/appearance.js";

const appearance: Translation<typeof en> = {
  colourTheme: "رنگ تھیم",
  layout: "لے آؤٹ",
  themes: {
    obsidian: "تقریباً سیاہ سطحیں، فیروزی رنگ کے ساتھ۔",
    midnight: "گہری نیوی سطحیں، ٹھنڈے نیلے رنگ کے ساتھ۔",
    nord: "مدھم قطبی نیلا سرمئی، پالے جیسے رنگوں کے ساتھ۔",
    amber: "گرم چارکول، سنہری رنگ کے ساتھ۔",
    paper: "گرم ہلکی تھیم، گہرے نارنجی رنگ کے ساتھ۔",
    terminal: "یک رنگ سیاہ اور فاسفر سبز۔",
  },
  layouts: {
    floating: {
      name: "تیرتا ہوا",
      description: "نقطہ دار کینوس، گول کونوں والے کارڈز اور گریڈیئنٹ ریل۔",
    },
    classic: {
      name: "کلاسک",
      description: "کنارے سے کنارے تک ورک اسپیس، سادہ پینلز کے ساتھ۔",
    },
  },
};

export default appearance;
