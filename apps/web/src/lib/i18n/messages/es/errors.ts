import type { Translation } from "../../translate.js";
import type en from "../en/errors.js";

const errors: Translation<typeof en> = {
  codes: {
    internal_error:
      "El servidor encontró un error inesperado. Consulte los registros del servidor para ver todos los detalles.",
    not_found: "Ninguna ruta ni recurso coincide con esta solicitud.",
    unauthorized:
      "Se requiere un token bearer. Envíe Authorization: Bearer <token>, usando MISH_AUTH_TOKEN o <dataDir>/auth-token.",
    forbidden_host: "El encabezado Host no está en la lista de permitidos.",
    cross_site_request:
      "La solicitud procede de otro sitio. Abra la interfaz de mish en el mismo origen.",
    invalid_origin: "El encabezado Origin no es una URL válida.",
    cross_origin_request: "El Origin no coincide con el Host de la solicitud.",
    unsupported_media_type: "Las solicitudes no seguras deben usar Content-Type: application/json.",
    rate_limited:
      "Demasiadas solicitudes en el último minuto. Espere un momento y vuelva a intentarlo.",
    payload_too_large:
      "El cuerpo de la solicitud supera MISH_MAX_BODY_BYTES (1 MiB de forma predeterminada).",
    docker_disabled:
      "La integración con Docker está desactivada. Establezca MISH_DOCKER=true para habilitar estas rutas.",
    invalid_json: "El cuerpo de la solicitud no es JSON válido.",
    invalid_roots: "roots debe contener de 1 a 32 cadenas no vacías.",
    invalid_cron: "cron debe ser una expresión cron de 5 campos, por ejemplo 0 3 * * *.",
    invalid_enabled: "enabled debe ser un valor booleano.",
    invalid_export_format: "format debe ser csv o json.",
    invalid_keep: "keep debe ser un número.",
    invalid_docker_overlay_request: "Se requieren los parámetros de consulta scan y container.",
    scheduler_unavailable: "El programador no está disponible en este servidor.",
    too_many_streams:
      "Demasiados flujos de progreso simultáneos. Cierre otra pestaña de escaneo y vuelva a intentarlo.",
    parse_error: "El núcleo devolvió una respuesta que el servidor no pudo analizar.",
    invalid_request: "El servidor envió al núcleo una solicitud JSON-RPC no válida.",
    method_not_found:
      "El núcleo no implementa este método. Es posible que las versiones del servidor y del núcleo no coincidan.",
    invalid_params: "El núcleo rechazó los parámetros de la solicitud.",
    conflict: "El núcleo rechazó la solicitud debido a una operación en conflicto.",
    unsupported_format: "La instantánea usa un formato de índice que esta compilación no admite.",
    core_unavailable:
      "No se puede acceder al núcleo de mish. Compruebe MISH_CORE_BIN y MISH_CORE_SOCKET y, después, lea los registros del contenedor.",
  },
};

export default errors;
