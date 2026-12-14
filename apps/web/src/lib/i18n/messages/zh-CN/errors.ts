import type { Translation } from "../../translate.js";
import type en from "../en/errors.js";

const errors: Translation<typeof en> = {
  codes: {
    internal_error: "服务器遇到意外错误。请查看服务器日志了解完整详情。",
    not_found: "没有与此请求匹配的路由或资源。",
    unauthorized:
      "需要 Bearer 令牌。请使用 MISH_AUTH_TOKEN 或 <dataDir>/auth-token 中的值发送 Authorization: Bearer <token>。",
    forbidden_host: "Host 标头不在允许列表中。",
    cross_site_request: "请求来自其他站点。请在同源下打开 mish UI。",
    invalid_origin: "Origin 标头不是有效的 URL。",
    cross_origin_request: "Origin 与请求的 Host 不匹配。",
    unsupported_media_type: "不安全的请求必须使用 Content-Type: application/json。",
    rate_limited: "过去一分钟内的请求过多。请稍候再试。",
    payload_too_large: "请求正文超过了 MISH_MAX_BODY_BYTES（默认 1 MiB）。",
    docker_disabled: "Docker 集成已关闭。设置 MISH_DOCKER=true 以启用这些路由。",
    invalid_json: "请求正文不是有效的 JSON。",
    invalid_roots: "roots 必须是 1 到 32 个非空字符串。",
    invalid_cron: "cron 必须是 5 字段的 cron 表达式，例如 0 3 * * *。",
    invalid_enabled: "enabled 必须是布尔值。",
    invalid_export_format: "format 必须是 csv 或 json。",
    invalid_keep: "keep 必须是数字。",
    invalid_docker_overlay_request: "必须同时提供 scan 和 container 查询参数。",
    scheduler_unavailable: "此服务器上的计划程序不可用。",
    too_many_streams: "并发的进度流过多。请关闭另一个扫描标签页后重试。",
    parse_error: "核心返回了服务器无法解析的响应。",
    invalid_request: "服务器向核心发送了无效的 JSON-RPC 请求。",
    method_not_found: "核心未实现此方法。服务器与核心的版本可能不匹配。",
    invalid_params: "核心拒绝了请求参数。",
    conflict: "由于存在冲突的操作，核心拒绝了该请求。",
    unsupported_format: "该快照使用了此版本不支持的索引格式。",
    core_unavailable:
      "无法连接 mish 核心。请检查 MISH_CORE_BIN 和 MISH_CORE_SOCKET，然后查看容器日志。",
  },
};

export default errors;
