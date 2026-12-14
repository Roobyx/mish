import type { Translation } from "../../translate.js";
import type en from "../en/errors.js";

const errors: Translation<typeof en> = {
  codes: {
    internal_error: "واجه الخادم خطأً غير متوقع. راجع سجلات الخادم للاطلاع على التفاصيل الكاملة.",
    not_found: "لا يوجد مسار أو مورد يطابق هذا الطلب.",
    unauthorized:
      "يلزم رمز Bearer. أرسل Authorization: Bearer <token>، باستخدام MISH_AUTH_TOKEN أو <dataDir>/auth-token.",
    forbidden_host: "ترويسة Host ليست ضمن القائمة المسموح بها.",
    cross_site_request: "جاء الطلب من موقع آخر. افتح واجهة mish من المصدر (origin) نفسه.",
    invalid_origin: "ترويسة Origin ليست عنوان URL صالحًا.",
    cross_origin_request: "قيمة Origin لا تطابق Host الخاص بالطلب.",
    unsupported_media_type: "يجب أن تستخدم الطلبات غير الآمنة Content-Type: application/json.",
    rate_limited: "طلبات كثيرة جدًا خلال الدقيقة الأخيرة. انتظر لحظة ثم أعد المحاولة.",
    payload_too_large: "نص الطلب أكبر من MISH_MAX_BODY_BYTES (الافتراضي 1 MiB).",
    docker_disabled: "تكامل Docker معطّل. اضبط MISH_DOCKER=true لتفعيل هذه المسارات.",
    invalid_json: "نص الطلب ليس JSON صالحًا.",
    invalid_roots: "يجب أن تكون roots من 1 إلى 32 سلسلة نصية غير فارغة.",
    invalid_cron: "يجب أن يكون cron تعبير cron من 5 حقول، مثل 0 3 * * *.",
    invalid_enabled: "يجب أن تكون قيمة enabled منطقية (boolean).",
    invalid_export_format: "يجب أن تكون قيمة format إما csv أو json.",
    invalid_keep: "يجب أن تكون قيمة keep رقمًا.",
    invalid_docker_overlay_request: "معاملا الاستعلام scan و container مطلوبان كلاهما.",
    scheduler_unavailable: "المجدول غير متاح على هذا الخادم.",
    too_many_streams:
      "عدد كبير جدًا من تدفقات التقدم المتزامنة. أغلق علامة تبويب فحص أخرى ثم أعد المحاولة.",
    parse_error: "أعادت النواة استجابة تعذر على الخادم تحليلها.",
    invalid_request: "أرسل الخادم إلى النواة طلب JSON-RPC غير صالح.",
    method_not_found: "لا تنفذ النواة هذه الطريقة. قد لا تتطابق إصدارات الخادم والنواة.",
    invalid_params: "رفضت النواة معاملات الطلب.",
    conflict: "رفضت النواة الطلب بسبب عملية متعارضة.",
    unsupported_format: "تستخدم اللقطة تنسيق فهرس لا يدعمه هذا الإصدار.",
    core_unavailable:
      "يتعذر الوصول إلى نواة mish. تحقق من MISH_CORE_BIN و MISH_CORE_SOCKET، ثم اقرأ سجلات الحاوية.",
  },
};

export default errors;
