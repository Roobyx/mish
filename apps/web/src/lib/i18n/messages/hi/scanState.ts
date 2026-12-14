import type { Translation } from "../../translate.js";
import type en from "../en/scanState.js";

const scanState: Translation<typeof en> = {
  queued: "कतार में",
  running: "चल रहा है",
  completed: "पूरा हुआ",
  failed: "विफल",
  cancelled: "रद्द किया गया",
};

export default scanState;
