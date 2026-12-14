import type { Translation } from "../../translate.js";
import type en from "../en/scanState.js";

const scanState: Translation<typeof en> = {
  queued: "قطار میں",
  running: "جاری",
  completed: "مکمل",
  failed: "ناکام",
  cancelled: "منسوخ",
};

export default scanState;
