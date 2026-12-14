import type { Translation } from "../../translate.js";
import type en from "../en/errors.js";

const errors: Translation<typeof en> = {
  codes: {
    internal_error:
      "サーバーで予期しないエラーが発生しました。詳細はサーバーのログを確認してください。",
    not_found: "この要求に一致するルートまたはリソースはありません。",
    unauthorized:
      "ベアラートークンが必要です。MISH_AUTH_TOKEN または <dataDir>/auth-token の値を使用して Authorization: Bearer <token> を送信してください。",
    forbidden_host: "Host ヘッダーが許可リストにありません。",
    cross_site_request:
      "要求が別のサイトから送信されました。同じオリジンで mish UI を開いてください。",
    invalid_origin: "Origin ヘッダーが有効な URL ではありません。",
    cross_origin_request: "Origin が要求の Host と一致しません。",
    unsupported_media_type:
      "安全でない要求には Content-Type: application/json を使用する必要があります。",
    rate_limited: "直近1分間の要求が多すぎます。しばらく待ってから再試行してください。",
    payload_too_large: "要求の本文が MISH_MAX_BODY_BYTES（既定値 1 MiB）を超えています。",
    docker_disabled:
      "Docker 連携は無効です。これらのルートを有効にするには MISH_DOCKER=true を設定してください。",
    invalid_json: "要求の本文が有効な JSON ではありません。",
    invalid_roots: "roots は1～32個の空でない文字列である必要があります。",
    invalid_cron: "cron は5フィールドの cron 式である必要があります（例：0 3 * * *）。",
    invalid_enabled: "enabled はブール値である必要があります。",
    invalid_export_format: "format は csv または json である必要があります。",
    invalid_keep: "keep は数値である必要があります。",
    invalid_docker_overlay_request: "scan と container の両方のクエリパラメーターが必要です。",
    scheduler_unavailable: "このサーバーではスケジューラーを利用できません。",
    too_many_streams:
      "同時に開いている進行状況ストリームが多すぎます。ほかのスキャンタブを閉じてから再試行してください。",
    parse_error: "サーバーが解析できない応答をコアが返しました。",
    invalid_request: "サーバーがコアに無効な JSON-RPC 要求を送信しました。",
    method_not_found:
      "コアはこのメソッドを実装していません。サーバーとコアのバージョンが一致していない可能性があります。",
    invalid_params: "コアが要求パラメーターを拒否しました。",
    conflict: "競合する操作があるため、コアが要求を拒否しました。",
    unsupported_format:
      "このスナップショットは、このビルドでサポートされていないインデックス形式を使用しています。",
    core_unavailable:
      "mish コアに接続できません。MISH_CORE_BIN と MISH_CORE_SOCKET を確認してから、コンテナーのログを確認してください。",
  },
};

export default errors;
