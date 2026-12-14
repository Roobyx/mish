import type { Translation } from "../../translate.js";
import type en from "../en/app.js";

const app: Translation<typeof en> = {
  tagline: "ڈسک تجزیہ کار",
  views: {
    dashboard: {
      label: "ڈرائیوز",
      hint: "ہوسٹ فائل سسٹمز اور ان کے تازہ ترین اسنیپ شاٹس",
    },
    treemap: {
      label: "ٹری میپ",
      hint: "موجودہ دائرہ کار کا رقبے کے تناسب سے نقشہ",
    },
    sunburst: {
      label: "سن برسٹ",
      hint: "موجودہ دائرہ کار کی شعاعی درجہ بندی",
    },
    icicle: {
      label: "آئسیکل",
      hint: "موجودہ دائرہ کار کی پرت دار درجہ بندی",
    },
    bubble: {
      label: "ببل",
      hint: "موجودہ دائرہ کار کے لیے گھنے ببلز",
    },
    bars: {
      label: "بارز",
      hint: "موجودہ دائرہ کار کے سب سے بڑے آئٹمز",
    },
    histogram: {
      label: "ہسٹوگرام",
      hint: "دائرہ کار میں سائز کی تقسیم",
    },
    heatmap: {
      label: "ہیٹ میپ",
      hint: "دائرہ کار میں فولڈرز کی کثافت",
    },
    extensions: {
      label: "ایکسٹینشنز",
      hint: "فائل کی قسم کے لحاظ سے استعمال شدہ جگہ",
    },
    age: {
      label: "عمر",
      hint: "ترمیم کی عمر کے لحاظ سے جگہ",
    },
    owners: {
      label: "مالکان",
      hint: "فائل کے مالک کے لحاظ سے جگہ",
    },
    docker: {
      label: "Docker",
      hint: "کنٹینرز کی جگہ (صرف پڑھنے کے لیے)",
    },
    duplicates: {
      label: "ڈپلیکیٹس",
      hint: "دہرائی گئی فائلیں اور ان سے ضائع ہونے والی جگہ",
    },
    diff: {
      label: "موازنہ",
      hint: "دو اسنیپ شاٹس کا موازنہ کریں",
    },
    schedules: {
      label: "شیڈولز",
      hint: "بار بار ہونے والے اسکینز",
    },
    settings: {
      label: "ترتیبات",
      hint: "رن ٹائم اسٹیٹس، اسنیپ شاٹس اور ظاہری شکل",
    },
  },
  groups: {
    overview: "جائزہ",
    analyze: "تجزیہ",
    insights: "بصیرتیں",
    operate: "آپریشنز",
    system: "سسٹم",
  },
  nav: {
    views: "مناظر",
    open: "نیویگیشن کھولیں",
    close: "نیویگیشن بند کریں",
    readOnlyBadge: "صرف پڑھیں",
  },
  header: {
    search: "تلاش",
    searchHint: "تلاش (Ctrl K)",
    newScan: "نیا اسکین",
    closeSearch: "تلاش بند کریں",
  },
  summary: {
    truncated: "{size} · نامکمل",
    nodes: {
      one: "{count} نوڈ",
      other: "{count} نوڈز",
    },
    buckets: {
      one: "{count} بکٹ",
      other: "{count} بکٹس",
    },
    containers: "کنٹینرز",
    duplicateFiles: "ڈپلیکیٹ فائلیں",
    snapshotDiff: "اسنیپ شاٹ موازنہ",
    cronJobs: "cron جابز",
  },
  breakdown: {
    extensions: "ایکسٹینشنز",
    extensionsGroup: "ایکسٹینشنز · {group}",
    age: "عمر",
    owners: "مالکان",
  },
  dashboard: {
    subtitle:
      "ہوسٹ فائل سسٹمز صرف پڑھنے کے لیے ماؤنٹ ہیں، ہر ایک کے تازہ ترین اسنیپ شاٹ کے ساتھ۔ اسکینز پڑھی جانے والی فائلوں میں کبھی تبدیلی نہیں کرتے۔",
    filesystems: "فائل سسٹمز",
    totalCapacity: "کل گنجائش {size}",
    snapshots: "اسنیپ شاٹس",
    inProgress: "{count} جاری",
    allComplete: "سب مکمل",
    latestIndex: "تازہ ترین انڈیکس",
    noSnapshotYet: "ابھی کوئی اسنیپ شاٹ نہیں",
    coverage: "کوریج",
    coverageValue: "{covered}/{total}",
    coverageMeta: "اسنیپ شاٹ والے فائل سسٹمز",
    mountedDrives: "ماؤنٹ شدہ ڈرائیوز",
  },
  docker: {
    subtitle: "کنٹینرز، امیجز، والیومز اور ماؤنٹس کی جگہ۔ ہر کال صرف پڑھنے کے لیے ہے۔",
    readOnly: "صرف پڑھنے کے لیے",
    overlayTree: "کنٹینر اوورلے ٹری",
    closeTree: "ٹری پینل بند کریں",
    noTreeData: "اس نوڈ کے لیے ٹری ڈیٹا دستیاب نہیں۔",
  },
  schedules: {
    subtitle: "cron ایکسپریشن کے مطابق بار بار صرف پڑھنے والے اسکینز چلائیں۔",
  },
  duplicates: {
    subtitle: "موجودہ دائرہ کار میں دہرائی جانے والی فائلیں، اور ان سے ضائع ہونے والی جگہ۔",
  },
  diff: {
    subtitle: "منتخب اسنیپ شاٹ کا بیس لائن سے موازنہ کریں۔",
  },
  empty: {
    title: "کوئی اسنیپ شاٹ منتخب نہیں",
    body: "اس ہوسٹ پر ڈسک کا استعمال دیکھنے کے لیے صرف پڑھنے والا اسکین شروع کریں۔",
  },
  explore: {
    colourMode: "رنگ موڈ",
    colourBySize: "ٹائلز کو سائز کے لحاظ سے رنگیں",
    colourByExtension: "ٹائلز کو ایکسٹینشن کے لحاظ سے رنگیں",
    size: "سائز",
    extension: "ایکسٹینشن",
    loadingView: "منظر لوڈ ہو رہا ہے",
    loading: "لوڈ ہو رہا ہے…",
    loadingTiles: "ٹائلز لوڈ ہو رہی ہیں",
    loadingTilesEllipsis: "ٹائلز لوڈ ہو رہی ہیں…",
    loadingHierarchy: "درجہ بندی لوڈ ہو رہی ہے",
    loadingHierarchyEllipsis: "درجہ بندی لوڈ ہو رہی ہے…",
    loadingNodes: "نوڈز لوڈ ہو رہے ہیں",
    loadingNodesEllipsis: "نوڈز لوڈ ہو رہے ہیں…",
    loadingHeatmap: "ہیٹ میپ لوڈ ہو رہا ہے",
    loadingHeatmapEllipsis: "ہیٹ میپ لوڈ ہو رہا ہے…",
    loadingHistogram: "ہسٹوگرام لوڈ ہو رہا ہے",
    loadingHistogramEllipsis: "ہسٹوگرام لوڈ ہو رہا ہے…",
    loadingBreakdown: "تفصیل لوڈ ہو رہی ہے",
    loadingBreakdownEllipsis: "تفصیل لوڈ ہو رہی ہے…",
    noTiles: "{scope} میں کوئی ٹائل نہیں۔",
    noChildren: "{scope} میں کوئی ذیلی آئٹم نہیں۔",
    noNodes: "{scope} میں کوئی نوڈ نہیں۔",
    noData: "{scope} میں کوئی ڈیٹا نہیں۔",
    noFilesOfType: "{scope} میں اس قسم کی کوئی فائل نہیں۔",
    treeWidth: "ٹری پینل کی چوڑائی",
    resizeHint: "ٹری کا سائز بدلنے کے لیے گھسیٹیں · ری سیٹ کرنے کے لیے ڈبل کلک کریں",
    tree: "ٹری",
    loadingItems: "دائرہ کار کے آئٹمز لوڈ ہو رہے ہیں",
  },
  loadingSnapshot: "اسنیپ شاٹ لوڈ ہو رہا ہے",
  loadingSnapshotEllipsis: "اسنیپ شاٹ لوڈ ہو رہا ہے…",
  launcher: {
    subtitle: "ہوسٹ فائل سسٹم کا صرف پڑھنے والا اسکین",
  },
  importedReport: {
    title: "درآمد شدہ رپورٹ",
    subtitle: "{type} · {view}",
  },
};

export default app;
