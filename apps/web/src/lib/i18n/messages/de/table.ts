import type { Translation } from "../../translate.js";
import type en from "../en/table.js";

const table: Translation<typeof en> = {
  name: "Name",
  allocated: "Belegt",
  apparent: "Scheinbar",
  items: "Elemente",
  loadingFolders: "Ordner werden geladen",
  loadingFolder: "Ordner wird geladen",
  loadingCount: { one: "{count} Ordner wird geladen…", other: "{count} Ordner werden geladen…" },
  collapse: "Reduzieren",
  expand: "Erweitern",
  docker: "Docker",
  error: "Fehler",
  noSnapshot: "Wählen Sie einen Snapshot aus, um seinen Baum anzuzeigen.",
  empty: "Keine Elemente in diesem Snapshot.",
};

export default table;
