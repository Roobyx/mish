import type { Translation } from "../../translate.js";
import type en from "../en/progress.js";

const progress: Translation<typeof en> = {
  runningScans: "Pemindaian berjalan",
  scanning: "Memindai",
  starting: "memulai…",
};

export default progress;
