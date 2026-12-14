/**
 * Messages for the server's stable error codes (`apps/server/src/errors.ts`).
 * Codes missing here fall back to the server's English text.
 */
export default {
  codes: {
    internal_error:
      "The server hit an unexpected error. Check the server logs for the full details.",
    not_found: "No route or resource matches this request.",
    unauthorized:
      "A bearer token is required. Send Authorization: Bearer <token>, using MISH_AUTH_TOKEN or <dataDir>/auth-token.",
    forbidden_host: "The Host header is not in the allowed list.",
    cross_site_request: "The request came from another site. Open the mish UI on the same origin.",
    invalid_origin: "The Origin header is not a valid URL.",
    cross_origin_request: "The Origin does not match the request Host.",
    unsupported_media_type: "Unsafe requests must use Content-Type: application/json.",
    rate_limited: "Too many requests in the last minute. Wait a moment and retry.",
    payload_too_large: "The request body is larger than MISH_MAX_BODY_BYTES (default 1 MiB).",
    docker_disabled: "Docker integration is off. Set MISH_DOCKER=true to enable these routes.",
    invalid_json: "The request body is not valid JSON.",
    invalid_roots: "roots must be 1..32 non-empty strings.",
    invalid_cron: "cron must be a 5-field cron expression, for example 0 3 * * *.",
    invalid_enabled: "enabled must be a boolean.",
    invalid_export_format: "format must be csv or json.",
    invalid_keep: "keep must be a number.",
    invalid_docker_overlay_request: "Both scan and container query parameters are required.",
    scheduler_unavailable: "The scheduler is not available on this server.",
    too_many_streams: "Too many concurrent progress streams. Close another scan tab and retry.",
    parse_error: "The core returned a response the server could not parse.",
    invalid_request: "The server sent the core an invalid JSON-RPC request.",
    method_not_found:
      "The core does not implement this method. The server and core versions may not match.",
    invalid_params: "The core rejected the request parameters.",
    conflict: "The core rejected the request because of a conflicting operation.",
    unsupported_format: "The snapshot uses an index format this build does not support.",
    core_unavailable:
      "The mish core is not reachable. Check MISH_CORE_BIN and MISH_CORE_SOCKET, then read the container logs.",
  },
} as const;
