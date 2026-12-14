export default {
  matchMode: "Duplicate match mode",
  modes: {
    nameSize: "name+size",
    nameSizeMtime: "name+size+mtime",
  },
  scanningFor: "Scanning for duplicates",
  scanning: "Scanning…",
  scanningLong: "Scanning for duplicates…",
  summary: {
    one: "{count} group · {wasted} wasted",
    other: "{count} groups · {wasted} wasted",
  },
  empty: "No duplicate files found in this scope.",
  count: "{count}×",
  wasted: "{size} wasted",
  copyPath: "Copy path",
  copiedPath: "Copied path",
  copy: "Copy",
  copied: "Copied",
} as const;
