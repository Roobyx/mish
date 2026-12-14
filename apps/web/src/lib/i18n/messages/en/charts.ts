export default {
  kinds: {
    file: "File",
    directory: "Folder",
    symlink: "Symlink",
    special: "Special",
  },
  loading: "Loading",
  logo: "Mish logo",
  /** Accessible name / tooltip for one node: name, kind and size. */
  nodeSummary: "{name}, {kind}, {size}",
  nodeTitle: "{name} · {kind} · {size}",
  kindSize: "{kind} · {size}",
  kindSizeShare: "{kind} · {size} · {share}",
  treemap: { label: "Disk usage treemap" },
  sunburst: { label: "Sunburst chart of disk usage" },
  icicle: { label: "Icicle chart of disk usage" },
  bubble: { label: "Bubble chart of disk usage" },
  bars: {
    metric: "Metric",
    allocated: "Allocated",
    apparent: "Apparent",
  },
  histogram: {
    label: "Size histogram",
    tooltip: {
      one: "{label}: {size} · {count} item",
      other: "{label}: {size} · {count} items",
    },
  },
  heatmap: {
    cellTitle: {
      one: "{age} · {sizeBucket} · {count} file · {size}",
      other: "{age} · {sizeBucket} · {count} files · {size}",
    },
    less: "less",
    more: "more (bytes)",
  },
  buckets: {
    noExtension: "(none)",
    age: {
      lt1d: "<1d",
      lt7d: "<7d",
      lt30d: "<30d",
      lt90d: "<90d",
      lt1y: "<1y",
      lt3y: "<3y",
      gt3y: ">3y",
    },
  },
} as const;
