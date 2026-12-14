import pkg from "../../package.json";

// Language-neutral site data. User-facing copy lives in `src/i18n/ui/*.ts`; the entries below
// carry ids that key into those dictionaries plus values that are never translated (numbers,
// commands, paths, product names). Doc links are root paths; pass them through
// `localizedPath()` before rendering.

export const site = {
  name: "mish",
  version: pkg.version,
  github: "https://github.com/Roobyx/mish",
  issues: "https://github.com/Roobyx/mish/issues",
  zip: "https://github.com/Roobyx/mish/archive/refs/heads/main.zip",
  license: "GPL-3.0-or-later",
  docs: "/overview/",
};

export const nav = [
  { id: "why", href: "/#why" },
  { id: "how", href: "/#how" },
  { id: "views", href: "/#views" },
  { id: "docs", href: "/overview/" },
] as const;

export const heroFacts = [
  { id: "folderSizes", value: "O(1)" },
  { id: "scanMemory", value: "O(depth)" },
  { id: "telemetry", value: "0" },
] as const;

export const steps = [
  {
    id: "scan",
    n: "01",
    artifact:
      "$ mish scan /var --json\n\npre-order nodes\nhardlink dedup\nsparse + mount flags\nO(depth) memory",
  },
  {
    id: "index",
    n: "02",
    artifact: "snapshots/8f2c/\n  manifest.json\n  nodes.bin\n  names.bin\n  subtree.bin",
  },
  {
    id: "explore",
    n: "03",
    artifact: "browser\n  → REST / SSE\n  → daemon (UDS)\n  → mmap\n\nJSON in, JSON out",
  },
] as const;

export const views = [
  { id: "treemap" },
  { id: "sunburst" },
  { id: "icicle" },
  { id: "bubble" },
  { id: "bars" },
  { id: "docker" },
] as const;

/** `mounts: null` renders the translated "none". */
export const containers = [
  {
    name: "postgres",
    image: "postgres:16",
    size: "42.6 GB",
    pct: 100,
    mounts: "pgdata → /var/lib/postgresql/data",
    cpu: "2.4%",
    mem: "412 MB",
    memPct: 34,
  },
  {
    name: "api",
    image: "app:1.4",
    size: "18.2 GB",
    pct: 43,
    mounts: "uploads → /app/uploads",
    cpu: "8.1%",
    mem: "1.2 GB",
    memPct: 78,
  },
  {
    name: "worker",
    image: "app:1.4",
    size: "9.4 GB",
    pct: 22,
    mounts: null,
    cpu: "1.2%",
    mem: "640 MB",
    memPct: 46,
  },
  {
    name: "redis",
    image: "redis:7",
    size: "3.1 GB",
    pct: 7,
    mounts: "redisdata → /data",
    cpu: "0.4%",
    mem: "96 MB",
    memPct: 12,
  },
];

export const trust = ["readOnly", "telemetry", "docker", "paths"] as const;

export const faq = [
  "changes",
  "memory",
  "root",
  "rootless",
  "auth",
  "platforms",
  "update",
  "scripts",
] as const;

export const install = {
  commands: ["git clone https://github.com/Roobyx/mish", "cd mish", "docker compose up -d --build"],
  requirements: ["os", "runtime", "access"] as const,
};
