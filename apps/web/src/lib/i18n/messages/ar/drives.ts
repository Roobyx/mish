import type { Translation } from "../../translate.js";
import type en from "../en/drives.js";

const drives: Translation<typeof en> = {
  reading: "جارٍ قراءة أنظمة ملفات المضيف",
  readingEllipsis: "جارٍ قراءة أنظمة ملفات المضيف…",
  noFilesystems:
    "لا يظهر أي نظام ملفات للمضيف في {path}. ركّب محرك أقراص هناك للقراءة فقط ثم أعد التحميل.",
  mountedUnder: {
    zero: "لا توجد أنظمة ملفات مُركَّبة للقراءة فقط ضمن {path}",
    one: "نظام ملفات واحد مُركَّب للقراءة فقط ضمن {path}",
    two: "نظاما ملفات مُركَّبان للقراءة فقط ضمن {path}",
    few: "{count} أنظمة ملفات مُركَّبة للقراءة فقط ضمن {path}",
    many: "{count} نظامَ ملفات مُركَّبًا للقراءة فقط ضمن {path}",
    other: "{count} نظام ملفات مُركَّب للقراءة فقط ضمن {path}",
  },
  refresh: "تحديث",
  coreUnreachable: "تعذر الوصول إلى النواة ({reason}) — يُعرض الجذر المُكوَّن فقط.",
  systemMount: "نقطة تركيب للنظام",
  temperatureHint: "درجة الحرارة التي أبلغ عنها مستشعر hwmon في المضيف",
  cardTabs: "تفاصيل {name}",
  tabs: {
    usage: "الاستخدام",
    details: "التفاصيل",
  },
  usedAria: "{percent} مستخدمة",
  freeOf: "{free} حرة من أصل {total}",
  usedPercent: "{used} مستخدمة · {percent}",
  capacityUnavailable: "السعة غير متاحة",
  noFsStats: "لا يبلغ المضيف عن إحصاءات نظام الملفات لنقطة التركيب هذه",
  ioCumulative: "عدادات I/O تراكمية منذ الإقلاع.",
  noCounters: "لا تتوفر عدادات أجهزة لنقطة التركيب هذه.",
  scannedAgo: "تم فحص {size} · {ago}",
  neverScanned: "لم يُفحص قط",
  scan: "فحص",
  rescan: "إعادة الفحص",
  scanning: "جارٍ الفحص…",
  facts: {
    model: "الطراز",
    serial: "الرقم التسلسلي",
    device: "الجهاز",
    backedBy: "مدعوم بـ",
    type: "النوع",
    bus: "الناقل",
    filesystem: "نظام الملفات",
    blockSize: "حجم الكتلة",
    inodes: "عُقد inode",
    read: "المقروء",
    written: "المكتوب",
    busy: "الانشغال",
    inFlight: "قيد التنفيذ",
  },
  kinds: {
    hdd: "HDD",
    ssd: "SSD",
  },
  inodesValue: "{used} من {total} ({percent})",
  ioValue: {
    zero: "{size} · لا عمليات",
    one: "{size} · عملية واحدة",
    two: "{size} · عمليتان",
    few: "{size} · {ops} عمليات",
    many: "{size} · {ops} عمليةً",
    other: "{size} · {ops} عملية",
  },
  busySinceBoot: "{percent} منذ الإقلاع",
  stats: {
    summary: "{free} حرة من أصل {total} · {percent} مستخدمة",
    detail: "{path} ({containerPath}) · {used} مستخدمة · {free} حرة من أصل {total}",
  },
  mounts: {
    absoluteRoot: "الجذر المطلق",
  },
};

export default drives;
