import type { Translation } from "../../translate.js";
import type en from "../en/app.js";

const app: Translation<typeof en> = {
  tagline: "محلل الأقراص",
  views: {
    dashboard: {
      label: "محركات الأقراص",
      hint: "أنظمة ملفات المضيف وأحدث لقطاتها",
    },
    treemap: {
      label: "خريطة شجرية",
      hint: "خريطة متناسبة المساحة للنطاق الحالي",
    },
    sunburst: {
      label: "مخطط شمسي",
      hint: "تسلسل هرمي دائري للنطاق الحالي",
    },
    icicle: {
      label: "مخطط جليدي",
      hint: "تسلسل هرمي متعدد الطبقات للنطاق الحالي",
    },
    bubble: {
      label: "فقاعات",
      hint: "فقاعات متراصة للنطاق الحالي",
    },
    bars: {
      label: "أشرطة",
      hint: "أكبر العناصر في النطاق الحالي",
    },
    histogram: {
      label: "مدرج تكراري",
      hint: "توزيع الأحجام عبر النطاق",
    },
    heatmap: {
      label: "خريطة حرارية",
      hint: "كثافة المجلدات عبر النطاق",
    },
    extensions: {
      label: "الامتدادات",
      hint: "المساحة المستخدمة حسب نوع الملف",
    },
    age: {
      label: "العمر",
      hint: "المساحة حسب عمر التعديل",
    },
    owners: {
      label: "المالكون",
      hint: "المساحة حسب مالك الملف",
    },
    docker: {
      label: "Docker",
      hint: "مساحة الحاويات (للقراءة فقط)",
    },
    duplicates: {
      label: "المكررات",
      hint: "الملفات المكررة والمساحة التي تهدرها",
    },
    diff: {
      label: "المقارنة",
      hint: "مقارنة لقطتين",
    },
    schedules: {
      label: "الجداول",
      hint: "عمليات فحص متكررة",
    },
    settings: {
      label: "الإعدادات",
      hint: "حالة التشغيل واللقطات والمظهر",
    },
  },
  groups: {
    overview: "نظرة عامة",
    analyze: "التحليل",
    insights: "الرؤى",
    operate: "التشغيل",
    system: "النظام",
  },
  nav: {
    views: "طرق العرض",
    open: "فتح التنقل",
    close: "إغلاق التنقل",
    readOnlyBadge: "قراءة",
  },
  header: {
    search: "بحث",
    searchHint: "بحث (Ctrl K)",
    newScan: "فحص جديد",
    closeSearch: "إغلاق البحث",
  },
  summary: {
    truncated: "{size} · مقتطع",
    nodes: {
      zero: "لا توجد عقد",
      one: "عقدة واحدة",
      two: "عقدتان",
      few: "{count} عقد",
      many: "{count} عقدةً",
      other: "{count} عقدة",
    },
    buckets: {
      zero: "لا توجد فئات",
      one: "فئة واحدة",
      two: "فئتان",
      few: "{count} فئات",
      many: "{count} فئةً",
      other: "{count} فئة",
    },
    containers: "الحاويات",
    duplicateFiles: "الملفات المكررة",
    snapshotDiff: "مقارنة اللقطات",
    cronJobs: "مهام cron",
  },
  breakdown: {
    extensions: "الامتدادات",
    extensionsGroup: "الامتدادات · {group}",
    age: "العمر",
    owners: "المالكون",
  },
  dashboard: {
    subtitle:
      "أنظمة ملفات المضيف مُركَّبة للقراءة فقط، مع أحدث لقطة لكل منها. لا يعدّل الفحص أبدًا الملفات التي يقرؤها.",
    filesystems: "أنظمة الملفات",
    totalCapacity: "السعة الإجمالية {size}",
    snapshots: "اللقطات",
    inProgress: "{count} قيد التنفيذ",
    allComplete: "اكتملت جميعها",
    latestIndex: "أحدث فهرس",
    noSnapshotYet: "لا توجد لقطة بعد",
    coverage: "التغطية",
    coverageValue: "{covered}/{total}",
    coverageMeta: "أنظمة ملفات لها لقطة",
    mountedDrives: "محركات الأقراص المُركَّبة",
  },
  docker: {
    subtitle: "مساحة الحاويات والصور ووحدات التخزين ونقاط التركيب. جميع الاستدعاءات للقراءة فقط.",
    readOnly: "للقراءة فقط",
    overlayTree: "شجرة طبقات overlay للحاوية",
    closeTree: "إغلاق لوحة الشجرة",
    noTreeData: "لا تتوفر بيانات شجرة لهذه العقدة.",
  },
  schedules: {
    subtitle: "تشغيل عمليات فحص متكررة للقراءة فقط وفق تعبير cron.",
  },
  duplicates: {
    subtitle: "الملفات المتكررة ضمن النطاق الحالي، والمساحة التي تهدرها.",
  },
  diff: {
    subtitle: "مقارنة اللقطة المحددة بلقطة أساس.",
  },
  empty: {
    title: "لم يتم تحديد لقطة",
    body: "ابدأ فحصًا للقراءة فقط لاستكشاف استخدام القرص على هذا المضيف.",
  },
  explore: {
    colourMode: "وضع التلوين",
    colourBySize: "تلوين المربعات حسب الحجم",
    colourByExtension: "تلوين المربعات حسب الامتداد",
    size: "الحجم",
    extension: "الامتداد",
    loadingView: "جارٍ تحميل العرض",
    loading: "جارٍ التحميل…",
    loadingTiles: "جارٍ تحميل المربعات",
    loadingTilesEllipsis: "جارٍ تحميل المربعات…",
    loadingHierarchy: "جارٍ تحميل التسلسل الهرمي",
    loadingHierarchyEllipsis: "جارٍ تحميل التسلسل الهرمي…",
    loadingNodes: "جارٍ تحميل العقد",
    loadingNodesEllipsis: "جارٍ تحميل العقد…",
    loadingHeatmap: "جارٍ تحميل الخريطة الحرارية",
    loadingHeatmapEllipsis: "جارٍ تحميل الخريطة الحرارية…",
    loadingHistogram: "جارٍ تحميل المدرج التكراري",
    loadingHistogramEllipsis: "جارٍ تحميل المدرج التكراري…",
    loadingBreakdown: "جارٍ تحميل التفصيل",
    loadingBreakdownEllipsis: "جارٍ تحميل التفصيل…",
    noTiles: "لا توجد مربعات في {scope}.",
    noChildren: "لا توجد عناصر فرعية في {scope}.",
    noNodes: "لا توجد عقد في {scope}.",
    noData: "لا توجد بيانات في {scope}.",
    noFilesOfType: "لا توجد ملفات من هذا النوع في {scope}.",
    treeWidth: "عرض لوحة الشجرة",
    resizeHint: "اسحب لتغيير حجم الشجرة · انقر نقرًا مزدوجًا لإعادة التعيين",
    tree: "الشجرة",
    loadingItems: "جارٍ تحميل العناصر في النطاق",
  },
  loadingSnapshot: "جارٍ تحميل اللقطة",
  loadingSnapshotEllipsis: "جارٍ تحميل اللقطة…",
  launcher: {
    subtitle: "فحص للقراءة فقط لنظام ملفات المضيف",
  },
  importedReport: {
    title: "تقرير مستورد",
    subtitle: "{type} · {view}",
  },
};

export default app;
