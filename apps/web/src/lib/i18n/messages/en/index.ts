import appearance from "./appearance.js";
import common from "./common.js";
import scanState from "./scanState.js";
import settings from "./settings.js";

/** English is the source of truth: every other locale is type-checked against this tree. */
const en = {
  common,
  appearance,
  scanState,
  settings,
};

export default en;
export type EnglishMessages = typeof en;
