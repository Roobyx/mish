import type { Translation } from "../../translate.js";
import type en from "../en/errors.js";

const errors: Translation<typeof en> = {
  codes: {
    internal_error:
      "Auf dem Server ist ein unerwarteter Fehler aufgetreten. Die vollständigen Details finden Sie in den Serverprotokollen.",
    not_found: "Keine Route oder Ressource entspricht dieser Anfrage.",
    unauthorized:
      "Ein Bearer-Token ist erforderlich. Senden Sie Authorization: Bearer <token> mit MISH_AUTH_TOKEN oder <dataDir>/auth-token.",
    forbidden_host: "Der Host-Header steht nicht in der Liste der zulässigen Werte.",
    cross_site_request:
      "Die Anfrage kam von einer anderen Website. Öffnen Sie die mish-Oberfläche über denselben Ursprung.",
    invalid_origin: "Der Origin-Header ist keine gültige URL.",
    cross_origin_request: "Der Origin stimmt nicht mit dem Host der Anfrage überein.",
    unsupported_media_type: "Unsichere Anfragen müssen Content-Type: application/json verwenden.",
    rate_limited:
      "Zu viele Anfragen in der letzten Minute. Warten Sie einen Moment und versuchen Sie es erneut.",
    payload_too_large: "Der Anfragetext ist größer als MISH_MAX_BODY_BYTES (Standard: 1 MiB).",
    docker_disabled:
      "Die Docker-Integration ist deaktiviert. Setzen Sie MISH_DOCKER=true, um diese Routen zu aktivieren.",
    invalid_json: "Der Anfragetext ist kein gültiges JSON.",
    invalid_roots: "roots muss aus 1 bis 32 nicht leeren Zeichenfolgen bestehen.",
    invalid_cron: "cron muss ein Cron-Ausdruck mit 5 Feldern sein, zum Beispiel 0 3 * * *.",
    invalid_enabled: "enabled muss ein boolescher Wert sein.",
    invalid_export_format: "format muss csv oder json sein.",
    invalid_keep: "keep muss eine Zahl sein.",
    invalid_docker_overlay_request:
      "Die Abfrageparameter scan und container sind beide erforderlich.",
    scheduler_unavailable: "Der Zeitplaner ist auf diesem Server nicht verfügbar.",
    too_many_streams:
      "Zu viele gleichzeitige Fortschrittsstreams. Schließen Sie einen anderen Scan-Tab und versuchen Sie es erneut.",
    parse_error: "Der Kern hat eine Antwort geliefert, die der Server nicht verarbeiten konnte.",
    invalid_request: "Der Server hat eine ungültige JSON-RPC-Anfrage an den Kern gesendet.",
    method_not_found:
      "Der Kern implementiert diese Methode nicht. Die Versionen von Server und Kern passen möglicherweise nicht zusammen.",
    invalid_params: "Der Kern hat die Anfrageparameter abgelehnt.",
    conflict: "Der Kern hat die Anfrage wegen eines widersprüchlichen Vorgangs abgelehnt.",
    unsupported_format:
      "Der Snapshot verwendet ein Indexformat, das dieser Build nicht unterstützt.",
    core_unavailable:
      "Der mish-Kern ist nicht erreichbar. Prüfen Sie MISH_CORE_BIN und MISH_CORE_SOCKET und lesen Sie dann die Containerprotokolle.",
  },
};

export default errors;
