// English strings for the landing page. This file is the source of truth: every other locale in
// this folder must have exactly these keys (see test/i18n.test.ts).
//
// Translator notes:
// - Tokens in braces, e.g. {path} or {license}, are filled in at render time. Keep them, move
//   them where the grammar needs them, never translate what is inside the braces.
// - Leave product and brand names (mish, Docker, Podman, Rust, Bun, Svelte, Astro, Supreme,
//   Azeret Mono, Portainer, GitHub), commands, flags, file paths, ports and version numbers as
//   they are.
// - Strings marked "upper case" are shown in capitals in English; write them the way the
//   target script reads best. Scripts without case should simply use the normal form.

export default {
  meta: {
    title: "mish — disk space analyzer for Linux servers",
    description:
      "Scan a filesystem once, then explore it as an interactive treemap in your browser. Read-only, Docker-aware, JSON-first, and built for servers.",
  },
  skipLink: "Skip to content",
  language: {
    label: "Language",
    menuLabel: "Choose a language",
  },
  header: {
    homeLabel: "mish, home",
    primaryNav: "Primary",
    mobileNav: "Mobile",
    nav: {
      why: "Why",
      how: "How",
      views: "Views",
      docs: "Docs",
    },
    getStarted: "Get started",
    menu: "Menu",
  },
  copy: {
    button: "Copy",
    copied: "Copied",
    copiedStatus: "Copied to clipboard.",
    failed: "Select and copy",
    failedStatus: "Copy failed. Select the command and copy it manually.",
  },
  hero: {
    title: "Where did the disk space go?",
    lede: "A read-only disk space analyzer. Index a filesystem once, then walk it in a browser; area is allocated bytes, so the biggest folder is the biggest block.",
    ctaDocker: "Run it with Docker",
    ctaViews: "See the views",
    trust: "Read-only by design. {license}.",
    factsLabel: "Properties",
    facts: {
      folderSizes: { label: "folder sizes", note: "one column read" },
      scanMemory: { label: "scan memory", note: "streams to disk" },
      telemetry: { label: "telemetry calls", note: "offline by default" },
    },
  },
  map: {
    crumbsLabel: "Snapshot path",
    root: "snapshot",
    sampleTag: "Sample snapshot",
    path: "Path",
    allocated: "Allocated",
    items: "Items",
    canvasLabel: "Treemap of the sample snapshot",
    legendLabel: "Colour key",
    hint: "Open a block to drill in.",
    back: "Up one level",
    caption:
      "A working map of a sample snapshot. The client uses the same rule: area is allocated bytes.",
    blockOpen: "{name} {size}, {items} items. Open {path}.",
    blockSelect: "{name} {size}, {items} items. Select {path}.",
    selected: "Selected {path}, {size}. No deeper breakdown in this sample.",
    opened: "Opened {path}. {count} entries.",
    kinds: {
      containers: "Containers",
      volumes: "Volumes",
      images: "Images",
      cache: "Cache",
      logs: "Logs",
      system: "System",
      home: "Home",
      data: "Data",
      other: "Other",
    },
  },
  statement: {
    titleLine1: "Area is bytes.",
    titleLine2: "Nothing else.",
    body1:
      "A folder twice the size gets twice the area. No pie charts that flatter small folders, no top-ten list that hides the long tail.",
    body2:
      "The map is the index, drawn. Read a block at rest, or open it and keep walking. The numbers never leave the tree.",
  },
  howItWorks: {
    title: "Scan once. Then stop waiting.",
    lede: "The scanner is a stream. The index is a set of flat files. Queries are reads, not crawls.",
    artifactLabel: "{title} artifact",
    more: "Read the architecture",
    steps: {
      scan: {
        title: "Scan",
        copy: "The scanner walks the tree in pre-order and streams node records to disk. Memory tracks depth, not the number of files. Hardlinked files are counted once.",
      },
      index: {
        title: "Index",
        copy: "A snapshot is four flat files: a manifest, fixed-size node records, concatenated names, and a subtree-size column. Folder totals are one read, not a recursive query.",
      },
      explore: {
        title: "Explore",
        copy: "The daemon serves depth-limited tiles over a Unix socket. The browser receives the rectangles it can draw, never fifty million rows. Every command and endpoint is JSON.",
      },
    },
  },
  views: {
    title: "The same snapshot, read six ways.",
    lede: "Every view is coupled to the same selection. Change the scope in one and the others follow. No view reloads the tree.",
    tabsLabel: "Views",
    sampleMeta: "Sample snapshot, {size}",
    guide: "Web UI guide",
    also: "Also in the client: histogram, extension, age and owner breakdowns, duplicate candidates, and snapshot diff.",
    itemCount: "{count} items",
    /** Upper case. */
    barsHeading: "TOP 6 BY ALLOCATED",
    /** Upper case. */
    containersHeading: "CONTAINERS",
    /** Upper case. */
    sample: "SAMPLE",
    items: {
      treemap: {
        name: "Treemap",
        blurb: "Area is allocated bytes. Click a block to drill in; breadcrumbs walk back out.",
      },
      sunburst: {
        name: "Sunburst",
        blurb: "The same hierarchy on a radial axis. Depth reads at a glance; exact sizes do not.",
      },
      icicle: {
        name: "Icicle",
        blurb: "One row per depth level, so a path reads as a straight line from root to file.",
      },
      bubble: {
        name: "Bubble",
        blurb: "Packed circles for the biggest entries. A fast read of what dominates the tree.",
      },
      bars: {
        name: "Bars",
        blurb: "The top 25 entries, ranked. Switch between allocated and apparent size.",
      },
      docker: {
        name: "Docker",
        blurb:
          "Container, image and volume sizes, with live CPU and memory from a GET-only socket.",
      },
    },
  },
  metrics: {
    /** Upper case. Short label before a CPU percentage. */
    cpu: "CPU {value}",
    /** Upper case. Short label before a memory size. */
    mem: "MEM {value}",
  },
  docker: {
    title: "The biggest folders are inside containers.",
    body1:
      "mish reads container, image and volume sizes from the Docker Engine API and maps mounts onto the snapshot. A volume stops being a mystery number in the treemap.",
    body2:
      "The socket is GET-only, through a proxy. The app never gets write access to Docker, and the Docker views report unavailable when there is no socket. Everything else keeps working.",
    tag: "GET-only",
    link: "Docker integration",
    cardLabel: "Sample container view",
    cardTitle: "Containers",
    cardTag: "Sample",
    noMounts: "none",
  },
  install: {
    title: "Three commands. Then open the map.",
    lede: "The compose file builds the Rust core, the API and the web client, mounts the host read-only, and starts a GET-only Docker proxy.",
    requirements: {
      os: { label: "OS", value: "Linux. The portable scanner builds on macOS and Windows." },
      runtime: { label: "Runtime", value: "Docker Engine with Compose v2." },
      access: { label: "Access", value: "Root or CAP_DAC_READ_SEARCH for a full filesystem scan." },
    },
    note: "Open {url} and press Scan. Start with {var} or {home}; a full {root} scan takes as long as the disk does.",
    terminal: "Terminal",
    commandsLabel: "Install commands",
    links: {
      zip: "Download .zip",
      portainer: "Portainer stack",
      source: "From source",
      cli: "CLI reference",
    },
  },
  trust: {
    title: "What it will not do.",
    items: {
      readOnly: {
        title: "Read-only",
        copy: "No delete, move or edit. The only writes go to its own data directory.",
      },
      telemetry: {
        title: "No telemetry",
        copy: "No external calls at runtime. It works with the network unplugged.",
      },
      docker: {
        title: "GET-only Docker",
        copy: "The app talks to a socket proxy that allows GET. It never gets write access.",
      },
      paths: {
        title: "Validated paths",
        copy: "API paths are checked against the indexed roots. Traversal outside them is rejected.",
      },
    },
    note: "No authentication in v1. Bind localhost or put it behind TLS.",
    link: "Security details",
  },
  faq: {
    title: "Questions operators ask.",
    lede: "Short answers here. The docs carry the long ones, including permissions and failure modes.",
    more: "Troubleshooting",
    items: {
      changes: {
        q: "Does mish change anything on the disk?",
        a: "No. It never deletes, moves or edits scanned files, and v1 exposes no destructive operation. Snapshots are written to its own data directory and nowhere else.",
      },
      memory: {
        q: "How much memory does a scan use?",
        a: "The scanner streams nodes to disk with state proportional to depth, not file count. The design budget is under 512 MB at 50 million files, and under 1 GB for the full stack. Measure your own tree before a 50M-file run.",
      },
      root: {
        q: "Do I need root?",
        a: "For a full filesystem scan, yes, or CAP_DAC_READ_SEARCH. Mounting a narrower path read-only works without broad access.",
      },
      rootless: {
        q: "What happens with rootless Docker or Podman?",
        a: "The Docker views report unavailable. The scanner, the index and every other view keep working. Docker is optional.",
      },
      auth: {
        q: "Is there authentication?",
        a: "Not in v1. Bind it to localhost or put it behind a reverse proxy with TLS. Do not expose port 9543 directly to the internet.",
      },
      platforms: {
        q: "Which platforms are supported?",
        a: "Linux is the primary target and has the fast path. The portable scanner builds on macOS and Windows; the Linux path is what is tuned.",
      },
      update: {
        q: "How do I update?",
        a: "Run git pull, then docker compose up -d --build. Snapshots stay in the mish-data volume.",
      },
      scripts: {
        q: "Can I query it from scripts?",
        a: "Yes. Every CLI command emits JSON with --json, and the daemon exposes a versioned JSON-RPC socket. The REST API mirrors it for the web client.",
      },
    },
  },
  footer: {
    title: "Point it at a disk.",
    srTitle: "Site footer",
    tagline: "A fast, headless disk index you can walk in a browser.",
    colophon: "Set in Supreme and Azeret Mono. Built with Rust, Bun, Svelte and Astro.",
    groups: {
      product: {
        title: "Product",
        links: { why: "Why", views: "Views", install: "Install" },
      },
      docs: {
        title: "Docs",
        links: {
          overview: "Overview",
          gettingStarted: "Getting started",
          installation: "Installation",
          webUi: "Web UI",
        },
      },
      reference: {
        title: "Reference",
        links: { cli: "CLI", api: "API", architecture: "Architecture", security: "Security" },
      },
      project: {
        title: "Project",
        links: { github: "GitHub", changelog: "Changelog", license: "License", issues: "Issues" },
      },
    },
  },
  notFound: {
    title: "Page not found",
    description: "This path is not in the mish index. Return to the map or open the documentation.",
    heading: "This path is not in the index.",
    lede: "The page you asked for is not in this snapshot. The map is still here, and the docs have every view, command and endpoint.",
    back: "Back to the map",
    docs: "Open the docs",
  },
} as const;
