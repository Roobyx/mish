import type { Translation } from "../../translate.js";
import type en from "../en/errors.js";

const errors: Translation<typeof en> = {
  codes: {
    internal_error: "سرور کو ایک غیر متوقع خرابی پیش آئی۔ مکمل تفصیلات کے لیے سرور لاگز دیکھیں۔",
    not_found: "کوئی روٹ یا ریسورس اس درخواست سے مماثل نہیں۔",
    unauthorized:
      "بیئرر ٹوکن درکار ہے۔ Authorization: Bearer <token> بھیجیں، MISH_AUTH_TOKEN یا <dataDir>/auth-token استعمال کرتے ہوئے۔",
    forbidden_host: "Host ہیڈر اجازت یافتہ فہرست میں شامل نہیں ہے۔",
    cross_site_request: "درخواست کسی دوسری سائٹ سے آئی۔ mish UI کو اسی origin پر کھولیں۔",
    invalid_origin: "Origin ہیڈر درست URL نہیں ہے۔",
    cross_origin_request: "Origin درخواست کے Host سے مماثل نہیں۔",
    unsupported_media_type:
      "غیر محفوظ درخواستوں میں Content-Type: application/json استعمال کرنا لازمی ہے۔",
    rate_limited:
      "پچھلے ایک منٹ میں بہت زیادہ درخواستیں۔ کچھ دیر انتظار کریں اور دوبارہ کوشش کریں۔",
    payload_too_large: "درخواست کا باڈی MISH_MAX_BODY_BYTES (ڈیفالٹ 1 MiB) سے بڑا ہے۔",
    docker_disabled:
      "Docker انٹیگریشن بند ہے۔ ان روٹس کو فعال کرنے کے لیے MISH_DOCKER=true سیٹ کریں۔",
    invalid_json: "درخواست کا باڈی درست JSON نہیں ہے۔",
    invalid_roots: "roots میں 1 سے 32 تک غیر خالی اسٹرنگز ہونی چاہئیں۔",
    invalid_cron: "cron کو 5 فیلڈز والا cron ایکسپریشن ہونا چاہیے، مثلاً 0 3 * * *۔",
    invalid_enabled: "enabled کو boolean ہونا چاہیے۔",
    invalid_export_format: "format کو csv یا json ہونا چاہیے۔",
    invalid_keep: "keep کو ایک عدد ہونا چاہیے۔",
    invalid_docker_overlay_request: "scan اور container دونوں query پیرامیٹرز درکار ہیں۔",
    scheduler_unavailable: "اس سرور پر شیڈولر دستیاب نہیں ہے۔",
    too_many_streams:
      "بیک وقت بہت زیادہ پراگریس اسٹریمز۔ اسکین کا کوئی دوسرا ٹیب بند کریں اور دوبارہ کوشش کریں۔",
    parse_error: "کور نے ایسا جواب دیا جسے سرور پارس نہیں کر سکا۔",
    invalid_request: "سرور نے کور کو ایک غلط JSON-RPC درخواست بھیجی۔",
    method_not_found: "کور اس میتھڈ کو سپورٹ نہیں کرتا۔ ممکن ہے سرور اور کور کے ورژن مماثل نہ ہوں۔",
    invalid_params: "کور نے درخواست کے پیرامیٹرز مسترد کر دیے۔",
    conflict: "کور نے ایک متصادم آپریشن کی وجہ سے درخواست مسترد کر دی۔",
    unsupported_format: "اسنیپ شاٹ ایسا انڈیکس فارمیٹ استعمال کرتا ہے جسے یہ بلڈ سپورٹ نہیں کرتا۔",
    core_unavailable:
      "mish کور تک رسائی ممکن نہیں۔ MISH_CORE_BIN اور MISH_CORE_SOCKET چیک کریں، پھر کنٹینر لاگز پڑھیں۔",
  },
};

export default errors;
