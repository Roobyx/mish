import type { Translation } from "../../translate.js";
import type en from "../en/errors.js";

const errors: Translation<typeof en> = {
  codes: {
    internal_error:
      "O servidor encontrou um erro inesperado. Consulte os logs do servidor para ver todos os detalhes.",
    not_found: "Nenhuma rota ou recurso corresponde a esta solicitação.",
    unauthorized:
      "É necessário um token bearer. Envie Authorization: Bearer <token>, usando MISH_AUTH_TOKEN ou <dataDir>/auth-token.",
    forbidden_host: "O cabeçalho Host não está na lista de permitidos.",
    cross_site_request:
      "A solicitação veio de outro site. Abra a interface do mish na mesma origem.",
    invalid_origin: "O cabeçalho Origin não é uma URL válida.",
    cross_origin_request: "O Origin não corresponde ao Host da solicitação.",
    unsupported_media_type: "Solicitações não seguras devem usar Content-Type: application/json.",
    rate_limited: "Muitas solicitações no último minuto. Aguarde um momento e tente novamente.",
    payload_too_large: "O corpo da solicitação é maior que MISH_MAX_BODY_BYTES (padrão: 1 MiB).",
    docker_disabled:
      "A integração com o Docker está desativada. Defina MISH_DOCKER=true para habilitar estas rotas.",
    invalid_json: "O corpo da solicitação não é um JSON válido.",
    invalid_roots: "roots deve conter de 1 a 32 strings não vazias.",
    invalid_cron: "cron deve ser uma expressão cron de 5 campos, por exemplo 0 3 * * *.",
    invalid_enabled: "enabled deve ser um booleano.",
    invalid_export_format: "format deve ser csv ou json.",
    invalid_keep: "keep deve ser um número.",
    invalid_docker_overlay_request: "Os parâmetros de consulta scan e container são obrigatórios.",
    scheduler_unavailable: "O agendador não está disponível neste servidor.",
    too_many_streams:
      "Muitos fluxos de progresso simultâneos. Feche outra guia de varredura e tente novamente.",
    parse_error: "O núcleo retornou uma resposta que o servidor não conseguiu interpretar.",
    invalid_request: "O servidor enviou ao núcleo uma solicitação JSON-RPC inválida.",
    method_not_found:
      "O núcleo não implementa este método. As versões do servidor e do núcleo podem não corresponder.",
    invalid_params: "O núcleo rejeitou os parâmetros da solicitação.",
    conflict: "O núcleo rejeitou a solicitação por causa de uma operação conflitante.",
    unsupported_format: "O instantâneo usa um formato de índice que esta compilação não suporta.",
    core_unavailable:
      "O núcleo do mish não está acessível. Verifique MISH_CORE_BIN e MISH_CORE_SOCKET e, em seguida, leia os logs do contêiner.",
  },
};

export default errors;
