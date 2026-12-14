import type { Translation } from "../../translate.js";
import type { EnglishMessages } from "../en/index.js";
import app from "./app.js";
import appearance from "./appearance.js";
import auth from "./auth.js";
import breadcrumb from "./breadcrumb.js";
import charts from "./charts.js";
import common from "./common.js";
import diff from "./diff.js";
import docker from "./docker.js";
import drives from "./drives.js";
import duplicates from "./duplicates.js";
import errors from "./errors.js";
import fileTypes from "./fileTypes.js";
import launcher from "./launcher.js";
import progress from "./progress.js";
import report from "./report.js";
import scanState from "./scanState.js";
import scanSwitcher from "./scanSwitcher.js";
import schedules from "./schedules.js";
import search from "./search.js";
import settings from "./settings.js";
import table from "./table.js";
import themeSwitcher from "./themeSwitcher.js";

const messages: Translation<EnglishMessages> = {
  common,
  appearance,
  scanState,
  settings,
  app,
  auth,
  breadcrumb,
  errors,
  docker,
  drives,
  table,
  report,
  themeSwitcher,
  launcher,
  schedules,
  scanSwitcher,
  progress,
  search,
  diff,
  duplicates,
  fileTypes,
  charts,
};

export default messages;
