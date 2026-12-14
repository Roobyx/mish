import type { Translation } from "../../translate.js";
import type en from "../en/errors.js";

const errors: Translation<typeof en> = {
  codes: {
    internal_error:
      "Le serveur a rencontré une erreur inattendue. Consultez les journaux du serveur pour obtenir tous les détails.",
    not_found: "Aucune route ni ressource ne correspond à cette requête.",
    unauthorized:
      "Un jeton Bearer est requis. Envoyez Authorization: Bearer <token>, en utilisant MISH_AUTH_TOKEN ou <dataDir>/auth-token.",
    forbidden_host: "L’en-tête Host ne figure pas dans la liste autorisée.",
    cross_site_request:
      "La requête provient d’un autre site. Ouvrez l’interface mish depuis la même origine.",
    invalid_origin: "L’en-tête Origin n’est pas une URL valide.",
    cross_origin_request: "L’en-tête Origin ne correspond pas à l’en-tête Host de la requête.",
    unsupported_media_type:
      "Les requêtes non sûres doivent utiliser Content-Type: application/json.",
    rate_limited:
      "Trop de requêtes au cours de la dernière minute. Patientez un instant, puis réessayez.",
    payload_too_large: "Le corps de la requête dépasse MISH_MAX_BODY_BYTES (1 Mio par défaut).",
    docker_disabled:
      "L’intégration Docker est désactivée. Définissez MISH_DOCKER=true pour activer ces routes.",
    invalid_json: "Le corps de la requête n’est pas un JSON valide.",
    invalid_roots: "roots doit contenir de 1 à 32 chaînes non vides.",
    invalid_cron: "cron doit être une expression cron à 5 champs, par exemple 0 3 * * *.",
    invalid_enabled: "enabled doit être un booléen.",
    invalid_export_format: "format doit valoir csv ou json.",
    invalid_keep: "keep doit être un nombre.",
    invalid_docker_overlay_request:
      "Les paramètres de requête scan et container sont tous deux requis.",
    scheduler_unavailable: "Le planificateur n’est pas disponible sur ce serveur.",
    too_many_streams:
      "Trop de flux de progression simultanés. Fermez un autre onglet d’analyse, puis réessayez.",
    parse_error: "Le moteur a renvoyé une réponse que le serveur n’a pas pu analyser.",
    invalid_request: "Le serveur a envoyé au moteur une requête JSON-RPC non valide.",
    method_not_found:
      "Le moteur n’implémente pas cette méthode. Les versions du serveur et du moteur ne correspondent peut-être pas.",
    invalid_params: "Le moteur a refusé les paramètres de la requête.",
    conflict: "Le moteur a refusé la requête en raison d’une opération en conflit.",
    unsupported_format:
      "L’instantané utilise un format d’index que cette version ne prend pas en charge.",
    core_unavailable:
      "Le moteur mish est injoignable. Vérifiez MISH_CORE_BIN et MISH_CORE_SOCKET, puis consultez les journaux du conteneur.",
  },
};

export default errors;
