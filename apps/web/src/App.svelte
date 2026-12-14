<script lang="ts">
  import type {
    DriveInfo,
    HealthResponse,
    HeatmapResponse,
    HierarchyNode,
    HistogramBucket,
    NodeRecord,
    ScanSummary,
    Tile,
  } from "@mish/api-types";
  import { onDestroy, onMount } from "svelte";

  import Bars from "./components/Bars.svelte";
  import Breadcrumb from "./components/Breadcrumb.svelte";
  import Breakdown from "./components/Breakdown.svelte";
  import Bubble from "./components/Bubble.svelte";
  import DiffPanel from "./components/DiffPanel.svelte";
  import DockerPanel from "./components/DockerPanel.svelte";
  import DriveStats from "./components/DriveStats.svelte";
  import DrivesDashboard from "./components/DrivesDashboard.svelte";
  import DuplicatesPanel from "./components/DuplicatesPanel.svelte";
  import FileTypes from "./components/FileTypes.svelte";
  import Heatmap from "./components/Heatmap.svelte";
  import Histogram from "./components/Histogram.svelte";
  import Icicle from "./components/Icicle.svelte";
  import Icon from "./components/Icon.svelte";
  import Logo from "./components/Logo.svelte";
  import Modal from "./components/Modal.svelte";
  import RankedTable from "./components/RankedTable.svelte";
  import ReportMenu from "./components/ReportMenu.svelte";
  import ReportViewer from "./components/ReportViewer.svelte";
  import ScanLauncher from "./components/ScanLauncher.svelte";
  import ScanProgressPanel from "./components/ScanProgressPanel.svelte";
  import ScanSwitcher from "./components/ScanSwitcher.svelte";
  import SearchPanel from "./components/SearchPanel.svelte";
  import SchedulesPanel from "./components/SchedulesPanel.svelte";
  import SettingsPanel from "./components/SettingsPanel.svelte";
  import Spinner from "./components/Spinner.svelte";
  import Sunburst from "./components/Sunburst.svelte";
  import Treemap from "./components/Treemap.svelte";
  import {
    errorDocs,
    errorMessage,
    getChildren,
    getDrives,
    getHealth,
    getHeatmap,
    getHistogram,
    getScan,
    getTiles,
    getTop,
    getTree,
    listScans,
  } from "./lib/api.js";
  import type { HistogramDim } from "./lib/api.js";
  import type { ColorMode } from "./lib/color.js";
  import { fileTypeLabel, groupOfExtension } from "./lib/file-types.js";
  import { formatAgo, formatBytes, formatNumber, formatPercent } from "./lib/format.js";
  import { isRtl, t } from "./lib/i18n/state.svelte.js";
  import type { IconName } from "./lib/icons.js";
  import { type MishReport, reportTypeLabel } from "./lib/report.js";
  import {
    applyLayout,
    readStoredLayout,
    storeLayout,
    type LayoutId,
  } from "./lib/shell-layout.js";
  import {
    clampTreeShare,
    DEFAULT_TREE_SHARE,
    MAX_TREE_SHARE,
    MIN_TREE_SHARE,
    readStoredTreeShare,
    storeTreeShare,
    treeShareFromPointer,
  } from "./lib/split-size.js";
  import {
    applyTheme,
    readStoredTheme,
    storeTheme,
    themeById,
    type ThemeId,
  } from "./lib/theme.js";

  type ViewId =
    | "dashboard"
    | "treemap"
    | "sunburst"
    | "icicle"
    | "bubble"
    | "bars"
    | "histogram"
    | "heatmap"
    | "extensions"
    | "age"
    | "owners"
    | "docker"
    | "duplicates"
    | "diff"
    | "schedules"
    | "settings";

  interface ViewDef {
    id: ViewId;
    icon: IconName;
  }

  const VIEWS: ViewDef[] = [
    { id: "dashboard", icon: "hard-drive" },
    { id: "treemap", icon: "treemap" },
    { id: "sunburst", icon: "pie-chart" },
    { id: "icicle", icon: "layers" },
    { id: "bubble", icon: "bubbles" },
    { id: "bars", icon: "bar-chart" },
    { id: "histogram", icon: "activity" },
    { id: "heatmap", icon: "grid" },
    { id: "extensions", icon: "file" },
    { id: "age", icon: "clock" },
    { id: "owners", icon: "users" },
    { id: "docker", icon: "box" },
    { id: "duplicates", icon: "copy" },
    { id: "diff", icon: "git-compare" },
    { id: "schedules", icon: "calendar" },
  ];

  type GroupId = "overview" | "analyze" | "insights" | "operate";

  interface NavGroup {
    id: GroupId;
    items: ViewDef[];
  }

  const NAV_GROUPS: NavGroup[] = [
    { id: "overview", items: VIEWS.filter((entry) => entry.id === "dashboard") },
    {
      id: "analyze",
      items: VIEWS.filter((entry) =>
        ["treemap", "sunburst", "icicle", "bubble", "bars"].includes(entry.id),
      ),
    },
    {
      id: "insights",
      items: VIEWS.filter((entry) =>
        ["histogram", "heatmap", "extensions", "age", "owners"].includes(entry.id),
      ),
    },
    {
      id: "operate",
      items: VIEWS.filter((entry) =>
        ["docker", "duplicates", "diff", "schedules"].includes(entry.id),
      ),
    },
  ];

  interface Crumb {
    id: number;
    name: string;
  }

  interface HashState {
    view: ViewId;
    scope: number | null;
    color: ColorMode;
    q: string;
  }

  function parseHash(): HashState {
    const raw =
      typeof window !== "undefined" && window.location.hash.length > 1
        ? window.location.hash.slice(1)
        : "";
    const params = new URLSearchParams(raw);
    const viewParam = params.get("view");
    const matched = VIEWS.find((entry) => entry.id === viewParam);
    const scopeRaw = params.get("scope");
    const scopeNum = scopeRaw === null ? Number.NaN : Number(scopeRaw);
    return {
      view: viewParam === "settings" ? "settings" : matched ? matched.id : "dashboard",
      scope: Number.isFinite(scopeNum) && scopeNum >= 0 ? scopeNum : null,
      color: params.get("color") === "ext" ? "ext" : "size",
      q: params.get("q") ?? "",
    };
  }

  const initial = parseHash();
  let pendingScope: number | null = initial.scope;

  let health = $state<HealthResponse | null>(null);
  let healthError = $state<unknown>(null);
  let scans = $state<ScanSummary[]>([]);
  let selectedId = $state<string | null>(null);

  let drives = $state<DriveInfo[]>([]);
  let drivesHostRoot = $state("/host");
  let drivesWarning = $state<string | null>(null);
  let drivesError = $state<unknown>(null);
  let drivesLoading = $state(false);

  let scopePath = $state<Crumb[]>([]);
  let scopeId = $state(0);

  let tiles = $state<Tile[]>([]);
  let childTotal = $state(0);
  let truncated = $state(false);

  let colorMode = $state<ColorMode>(initial.color);
  let view = $state<ViewId>(initial.view);
  let loading = $state(false);
  let tileBusy = $state(false);
  let childBusy = $state(false);
  let swhitching = $state(true);
  let error = $state<unknown>(null);

  let tree = $state<HierarchyNode | null>(null);
  let topNodes = $state<NodeRecord[]>([]);
  let histogram = $state<HistogramBucket[]>([]);
  /** File-type group the Extensions breakdown is filtered to, or null. */
  let extGroup = $state<string | null>(null);
  let heatmapData = $state<HeatmapResponse | null>(null);
  let viewLoading = $state(false);
  let viewError = $state<unknown>(null);

  let searchOpen = $state(initial.q.length > 0);
  let searchQuery = $state(initial.q);
  let launcherOpen = $state(false);
  let sidebarOpen = $state(false);

  /** Report opened from a `.mish` file, shown in a read-only viewer. */
  let reportView = $state<MishReport | null>(null);
  let toast = $state<string | null>(null);
  let toastTimer: ReturnType<typeof setTimeout> | undefined;

  /** Selected colour theme, persisted in local storage. */
  let theme = $state<ThemeId>(readStoredTheme());

  /** Selected shell layout, persisted in local storage. */
  let layout = $state<LayoutId>(readStoredLayout());

  /** Tree panel share of the explore split, persisted in local storage. */
  let treeShare = $state(readStoredTreeShare());
  let splitEl = $state<HTMLElement | null>(null);
  let resizingTree = $state(false);

  /** Node id whose overlay tree is shown in the Docker side panel, or null when closed. */
  let sideTreeNodeId = $state<number | null>(null);

  let treemapHost = $state<HTMLDivElement | null>(null);
  let hostW = $state(0);
  let hostH = $state(0);
  let tilesSeq = 0;
  let childrenSeq = 0;
  let viewSeq = 0;
  let scanSeq = 0;
  let switchTimer: ReturnType<typeof setTimeout> | undefined;

  onDestroy(() => {
    clearTimeout(switchTimer);
    clearTimeout(toastTimer);
  });

  function timestampOf(scan: ScanSummary): number {
    return scan.finishedAtMs ?? scan.startedAtMs;
  }

  function viewDef(id: ViewId): ViewDef {
    if (id === "settings") return { id, icon: "settings" };
    return VIEWS.find((entry) => entry.id === id) ?? { id, icon: "file" };
  }

  const currentDef = $derived(viewDef(view));
  const currentGroup = $derived(
    view === "settings"
      ? t("app.groups.system")
      : t(
          `app.groups.${NAV_GROUPS.find((group) => group.items.some((entry) => entry.id === view))?.id ?? "overview"}`,
        ),
  );
  const activeTheme = $derived(themeById(theme));

  function chooseTheme(id: ThemeId): void {
    theme = id;
    applyTheme(id);
    storeTheme(id);
  }

  function chooseLayout(id: LayoutId): void {
    layout = id;
    applyLayout(id);
    storeLayout(id);
  }

  function persistTreeShare(share: number): void {
    treeShare = clampTreeShare(share);
    storeTreeShare(treeShare);
  }

  function startTreeResize(event: PointerEvent): void {
    if (event.button !== 0) return;
    event.preventDefault();
    resizingTree = true;
    (event.currentTarget as HTMLElement).setPointerCapture(event.pointerId);
  }

  function moveTreeResize(event: PointerEvent): void {
    if (!resizingTree || !splitEl) return;
    const rect = splitEl.getBoundingClientRect();
    const style = getComputedStyle(splitEl);
    treeShare = treeShareFromPointer(event.clientX, {
      left: rect.left,
      width: rect.width,
      paddingLeft: Number.parseFloat(style.paddingLeft) || 0,
      paddingRight: Number.parseFloat(style.paddingRight) || 0,
      rtl: style.direction === "rtl",
    });
  }

  function endTreeResize(event: PointerEvent): void {
    if (!resizingTree) return;
    resizingTree = false;
    const target = event.currentTarget as HTMLElement;
    if (target.hasPointerCapture(event.pointerId)) target.releasePointerCapture(event.pointerId);
    storeTreeShare(treeShare);
  }

  function resetTreeShare(): void {
    persistTreeShare(DEFAULT_TREE_SHARE);
  }

  function handleTreeResizerKeydown(event: KeyboardEvent): void {
    // The tree pane trails the divider, so the arrow that widens it flips with direction.
    const step = (event.shiftKey ? 0.08 : 0.02) * (isRtl() ? -1 : 1);
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      persistTreeShare(treeShare + step);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      persistTreeShare(treeShare - step);
    } else if (event.key === "Home") {
      event.preventDefault();
      persistTreeShare(MIN_TREE_SHARE);
    } else if (event.key === "End") {
      event.preventDefault();
      persistTreeShare(MAX_TREE_SHARE);
    }
  }

  function go(next: ViewId): void {
    view = next;
    sidebarOpen = false;
    searchOpen = false;
  }

  function toggleSearch(): void {
    if (!selectedId) return;
    searchOpen = !searchOpen;
  }

  function showToast(message: string): void {
    toast = message;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => (toast = null), 4_000);
  }

  function handleReportImport(report: MishReport): void {
    reportView = report;
  }

  /** Veil the shell while another snapshot is selected and its data arrives. */
  function beginSwitch(): void {
    swhitching = true;
    clearTimeout(switchTimer);
    switchTimer = setTimeout(() => (swhitching = false), 8000);
  }

  function endSwitch(): void {
    clearTimeout(switchTimer);
    swhitching = false;
  }

  function bucket(value: number): number {
    if (value <= 0) return 0;
    return Math.max(256, Math.round(value / 128) * 128);
  }

  const tileW = $derived(bucket(hostW));
  const tileH = $derived(bucket(hostH));
  const scopeLabel = $derived(scopePath[scopePath.length - 1]?.name ?? "/");
  const totalBytes = $derived(tiles.reduce((sum, tile) => sum + tile.size, 0));
  const isHierarchyView = $derived(view === "sunburst" || view === "icicle" || view === "bubble");

  const snapshotRoot = $derived.by(() => {
    const scan = scans.find((entry) => entry.id === selectedId);
    return scan?.roots[0] ?? null;
  });

  /** The current chart is rendered and safe to rasterize. */
  const canExportImage = $derived.by(() => {
    if (!selectedId || !treemapHost) return false;
    if (view === "treemap") return !loading && !error && tiles.length > 0;
    if (isHierarchyView) {
      return !viewLoading && !viewError && (tree?.children?.length ?? 0) > 0;
    }
    if (view === "bars") return !viewLoading && !viewError && topNodes.length > 0;
    if (view === "heatmap") return !viewLoading && !viewError && heatmapData !== null;
    if (
      view === "histogram" ||
      view === "extensions" ||
      view === "age" ||
      view === "owners"
    ) {
      return !viewLoading && !viewError && histogram.length > 0;
    }
    return false;
  });

  const completedScans = $derived(scans.filter((scan) => scan.state === "completed"));
  const newestCompleted = $derived.by(() => {
    let newest: ScanSummary | null = null;
    for (const scan of completedScans) {
      if (!newest || timestampOf(scan) > timestampOf(newest)) newest = scan;
    }
    return newest;
  });
  const totalCapacity = $derived(
    drives.reduce((sum, drive) => sum + (drive.totalBytes ?? 0), 0),
  );
  const coveredDriveCount = $derived(
    drives.filter((drive) =>
      completedScans.some((scan) => scan.roots.includes(drive.containerPath)),
    ).length,
  );

  const viewSummary = $derived.by(() => {
    if (view === "dashboard") return t("common.snapshots", { count: scans.length });
    if (view === "treemap") {
      const size = formatBytes(totalBytes);
      return truncated ? t("app.summary.truncated", { size }) : size;
    }
    if (isHierarchyView) return tree ? formatBytes(tree.size) : "—";
    if (view === "bars") return t("app.summary.nodes", { count: topNodes.length });
    if (view === "docker") return t("app.summary.containers");
    if (view === "duplicates") return t("app.summary.duplicateFiles");
    if (view === "diff") return t("app.summary.snapshotDiff");
    if (view === "schedules") return t("app.summary.cronJobs");
    return t("app.summary.buckets", { count: histogram.length });
  });

  /** Extensions breakdown rows, narrowed to the chosen file-type group. */
  const extItems = $derived.by(() =>
    extGroup === null
      ? histogram
      : histogram.filter((bucket) => groupOfExtension(bucket.key) === extGroup),
  );

  const breakdownTitle = $derived.by(() => {
    if (view === "extensions") {
      return extGroup === null
        ? t("app.breakdown.extensions")
        : t("app.breakdown.extensionsGroup", { group: fileTypeLabel(extGroup) });
    }
    return view === "age" ? t("app.breakdown.age") : t("app.breakdown.owners");
  });

  const scopePathIds = $derived.by(() => scopePath.map((crumb) => crumb.id));

  /** The filesystem the selected snapshot scann, matched to the host drives. */
  const activeDrive = $derived.by(() => {
    const summary = scans.find((scan) => scan.id === selectedId);
    const root = summary ? (summary.roots[0] ?? "") : "";
    if (root.length === 0) return null;
    const same = drives.find((drive) => drive.containerPath === root);
    if (same) return same;
    let best: DriveInfo | null = null;
    for (const drive of drives) {
      if (root.slice(0, drive.containerPath.length) !== drive.containerPath) continue;
      if (!best || drive.containerPath.length > best.containerPath.length) best = drive;
    }
    return best;
  });

  /** The starting root of the snapshot, always the top row of the tree panel. */
  const treeRoot = $derived.by(() => {
    const root = scopePath[0];
    if (!root) return null;
    const summary = scans.find((scan) => scan.id === selectedId);
    return {
      id: root.id,
      name: root.name,
      size: summary?.bytesAlloc ?? 0,
      items: (summary?.files ?? 0) + (summary?.dirs ?? 0),
    };
  });

  async function loadScans(): Promise<void> {
    try {
      scans = await listScans();
    } catch (cause) {
      error = cause;
    }
  }

  async function loadDrives(): Promise<void> {
    drivesLoading = true;
    drivesError = null;
    try {
      const response = await getDrives();
      drives = response.drives;
      drivesHostRoot = response.hostRoot;
      drivesWarning = response.warning ?? null;
    } catch (cause) {
      drivesError = cause;
    } finally {
      drivesLoading = false;
    }
  }

  async function selectScan(id: string): Promise<void> {
    const seq = scanSeq + 1;
    scanSeq = seq;
    const changed = id !== selectedId;
    selectedId = id;
    if (changed) beginSwitch();
    const requested = pendingScope;
    pendingScope = null;
    scopeId = requested ?? 0;
    let summary = scans.find((scan) => scan.id === id) ?? null;
    if (!summary) {
      try {
        summary = await getScan(id);
      } catch (cause) {
        error = cause;
      }
    }
    if (seq !== scanSeq) return;
    scopePath = [{ id: requested ?? 0, name: summary?.roots[0] ?? "/" }];
    extGroup = null;
    // The treemap drops the veiled shell once its tiles for the new snapshot
    // arrive; every other view has nothing left to wait for.
    if (view !== "treemap") endSwitch();
  }

  async function handleCreated(id: string): Promise<void> {
    // A scan was started: refresh the list so it appears, and pick the newest
    // completed snapshot if nothing is selected. Progress is shown globally by
    // <ScanProgressPanel />, and we navigate when it finishes.
    await loadScans();
    if (!selectedId) {
      const newest = scans
        .filter((scan) => scan.state === "completed")
        .sort((a, b) => timestampOf(b) - timestampOf(a))[0];
      if (newest) await selectScan(newest.id);
    }
    void id;
  }

  async function handleScanFinished(id: string): Promise<void> {
    await loadScans();
    const scan = scans.find((entry) => entry.id === id);
    if (scan?.state === "completed") {
      await selectScan(id);
    }
  }

  async function handleScansChanged(): Promise<void> {
    await loadScans();
    if (!selectedId) return;
    if (scans.some((scan) => scan.id === selectedId)) return;
    const newest = scans
      .filter((scan) => scan.state === "completed")
      .sort((a, b) => timestampOf(b) - timestampOf(a))[0];
    if (newest) {
      await selectScan(newest.id);
    } else {
      selectedId = null;
      scopeId = 0;
      scopePath = [];
    }
  }

  function openLauncher(): void {
    launcherOpen = true;
  }

  async function handleLauncherCreated(id: string): Promise<void> {
    launcherOpen = false;
    await handleCreated(id);
  }

  /** Open a drive's snapshot from the dashboard. */
  async function openScan(id: string): Promise<void> {
    if (id.length === 0) return;
    view = "treemap";
    await selectScan(id);
  }

  async function loadTiles(
    scanId: string,
    scope: number,
    width: number,
    height: number,
    color: ColorMode,
  ): Promise<void> {
    const seq = tilesSeq + 1;
    tilesSeq = seq;
    loading = true;
    error = null;
    try {
      const response = await getTiles(scanId, { scope, depth: 1, w: width, h: height, color });
      if (seq !== tilesSeq) return;
      tiles = response.tiles;
      truncated = response.truncated;
      const root = scopePath[0];
      if (scopePath.length === 1 && root && root.id !== response.scope) {
        scopePath = [{ id: response.scope, name: root.name }];
      }
    } catch (cause) {
      if (seq !== tilesSeq) return;
      error = cause;
    } finally {
      if (seq !== tilesSeq) return;
      loading = false;
      endSwitch();
    }
  }

  async function loadChildren(scanId: string, scope: number): Promise<void> {
    const seq = childrenSeq + 1;
    childrenSeq = seq;
    childBusy = true;
    try {
      const response = await getChildren(scanId, scope, { sort: "size", limit: 1000 });
      if (seq !== childrenSeq) return;
      childTotal = response.total;
    } catch (cause) {
      if (seq !== childrenSeq) return;
      error = cause;
    } finally {
      if (seq === childrenSeq) childBusy = false;
    }
  }

  async function loadViewData(): Promise<void> {
    const scanId = selectedId;
    if (!scanId) return;
    const seq = viewSeq + 1;
    viewSeq = seq;
    viewError = null;
    if (isHierarchyView) {
      tree = null;
    } else if (view === "bars") {
      topNodes = [];
    } else if (view === "heatmap") {
      heatmapData = null;
    } else {
      histogram = [];
    }
    viewLoading = true;
    try {
      if (isHierarchyView) {
        const response = await getTree(scanId, scopeId, 3, 2000);
        if (seq !== viewSeq) return;
        tree = response.root;
      } else if (view === "bars") {
        const nodes = await getTop(scanId, { n: 25, scope: scopeId });
        if (seq !== viewSeq) return;
        topNodes = nodes;
      } else if (view === "heatmap") {
        const response = await getHeatmap(scanId, scopeId);
        if (seq !== viewSeq) return;
        heatmapData = response;
      } else {
        const dim: HistogramDim =
          view === "histogram" ? "size" : view === "age" ? "age" : view === "owners" ? "owner" : "ext";
        const response = await getHistogram(scanId, dim, scopeId);
        if (seq !== viewSeq) return;
        histogram = response.items;
      }
    } catch (cause) {
      if (seq !== viewSeq) return;
      viewError = cause;
    } finally {
      if (seq === viewSeq) viewLoading = false;
    }
  }

  function pushScope(id: number, name: string): void {
    scopePath = [...scopePath, { id, name }];
    scopeId = id;
    extGroup = null;
  }

  async function openTile(tile: Tile): Promise<void> {
    const scanId = selectedId;
    if (!scanId) return;
    tileBusy = true;
    try {
      const response = await getChildren(scanId, tile.node, { limit: 1, sort: "name" });
      if (response.total === 0) return;
      pushScope(tile.node, tile.name);
    } catch (cause) {
      error = cause;
    } finally {
      tileBusy = false;
    }
  }

  function openNode(node: NodeRecord): void {
    if (node.kind !== "directory") return;
    if (node.children <= 0 && node.hasChildren !== true) return;
    pushScope(node.id, node.name);
  }

  async function openHierarchy(node: HierarchyNode): Promise<void> {
    if (node.kind !== "directory") return;
    if (node.children && node.children.length > 0) {
      pushScope(node.id, node.name);
      return;
    }
    const scanId = selectedId;
    if (!scanId) return;
    tileBusy = true;
    try {
      const response = await getChildren(scanId, node.id, { limit: 1, sort: "name" });
      if (response.total === 0) return;
      pushScope(node.id, node.name);
    } catch (cause) {
      error = cause;
    } finally {
      tileBusy = false;
    }
  }

  function navigate(index: number): void {
    const target = scopePath[index];
    if (!target) return;
    scopePath = scopePath.slice(0, index + 1);
    scopeId = target.id;
    extGroup = null;
  }

  async function openManagedScan(id: string): Promise<void> {
    view = "treemap";
    await selectScan(id);
  }

  onMount(() => {
    applyTheme(theme);
    applyLayout(layout);

    function onKeydown(event: KeyboardEvent): void {
      const target = event.target;
      if (target instanceof HTMLElement) {
        const tag = target.tagName;
        if (
          tag === "INPUT" ||
          tag === "TEXTAREA" ||
          tag === "SELECT" ||
          target.isContentEditable
        ) {
          return;
        }
      }
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (selectedId) searchOpen = !searchOpen;
        return;
      }
      if (event.key === "/" && !event.ctrlKey && !event.metaKey && !event.altKey) {
        event.preventDefault();
        if (selectedId) searchOpen = true;
        return;
      }
      if (event.key === "Escape") sidebarOpen = false;
    }

    window.addEventListener("keydown", onKeydown);
    return () => window.removeEventListener("keydown", onKeydown);
  });

  onMount(() => {
    void (async () => {
      // Arm the fallback for the initial veil: a hung API must never leave the
      // shell covered with no way to reach the launcher.
      beginSwitch();
      try {
        health = await getHealth();
      } catch (cause) {
        healthError = cause;
      }
      try {
        void loadDrives();
        await loadScans();
        const completed = scans
          .filter((scan) => scan.state === "completed")
          .sort((a, b) => timestampOf(b) - timestampOf(a));
        const newest = completed[0];
        if (newest) await selectScan(newest.id);
        // Nothing scann yet: the dashboard is empty, so offer the launcher.
        if (!newest) launcherOpen = true;
        // The treemap drops the veil once its tiles arrive; every other case has
        // nothing left to wait for.
        if (view !== "treemap" || !newest) endSwitch();
      } catch (cause) {
        error = cause;
        endSwitch();
      }
    })();
  });

  $effect(() => {
    const host = treemapHost;
    if (!host) return;
    const observer = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      hostW = entry.contentRect.width;
      hostH = entry.contentRect.height;
    });
    observer.observe(host);
    return () => observer.disconnect();
  });

  $effect(() => {
    if (view !== "treemap") return;
    const scanId = selectedId;
    const scope = scopeId;
    const width = tileW;
    const height = tileH;
    const color = colorMode;
    if (!scanId || width <= 0 || height <= 0) return;
    void loadTiles(scanId, scope, width, height, color);
  });

  $effect(() => {
    const scanId = selectedId;
    const scope = scopeId;
    if (!scanId) return;
    void loadChildren(scanId, scope);
  });

  $effect(() => {
    const scanId = selectedId;
    const active = view;
    if (
      !scanId ||
      active === "dashboard" ||
      active === "treemap" ||
      active === "docker" ||
      active === "duplicates" ||
      active === "diff" ||
      active === "schedules" ||
      active === "settings"
    )
      return;
    void loadViewData();
  });

  $effect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams();
    // The dashboard is the default view, so it stays out of the hash.
    if (view !== "dashboard") params.set("view", view);
    if (scopeId !== 0) params.set("scope", String(scopeId));
    params.set("color", colorMode);
    const trimmed = searchQuery.trim();
    if (trimmed.length > 0) params.set("q", trimmed);
    const hash = `#${params.toString()}`;
    if (window.location.hash !== hash) window.history.replaceState(null, "", hash);
  });
</script>

{#snippet errorLine(value: unknown)}
  <p class="state err" role="alert">
    {errorMessage(value)}
    {#if errorDocs(value)}
      <a class="error-fix" href={errorDocs(value)} target="_blank" rel="noreferrer">{t("common.howToFix")}</a>
    {/if}
  </p>
{/snippet}

<div class="shell">
  <aside class="sidebar" class:open={sidebarOpen}>
    <div class="sidebar-brand">
      <Logo size={32} />
      <div class="brand-text">
        <strong>mish</strong>
        <span>{t("app.tagline")}</span>
      </div>
      <button
        type="button"
        class="icon-button sidebar-close"
        aria-label={t("app.nav.close")}
        onclick={() => (sidebarOpen = false)}
      >
        <Icon name="x" size={16} />
      </button>
    </div>

    <nav class="sidebar-nav" aria-label={t("app.nav.views")}>
      {#each NAV_GROUPS as group (group.id)}
        <div class="nav-group">
          <span class="nav-label">{t(`app.groups.${group.id}`)}</span>
          {#each group.items as entry (entry.id)}
            <button
              type="button"
              class="nav-item"
              class:active={view === entry.id}
              aria-current={view === entry.id ? "page" : undefined}
              title={t(`app.views.${entry.id}.hint`)}
              onclick={() => go(entry.id)}
            >
              <span class="nav-icon"><Icon name={entry.icon} size={16} /></span>
              <span class="nav-text">{t(`app.views.${entry.id}.label`)}</span>
              {#if entry.id === "docker"}
                <span class="nav-badge">{t("app.nav.readOnlyBadge")}</span>
              {/if}
            </button>
          {/each}
        </div>
      {/each}
    </nav>

    <div class="sidebar-footer">
      <button
        type="button"
        class="nav-item"
        class:active={view === "settings"}
        aria-current={view === "settings" ? "page" : undefined}
        onclick={() => go("settings")}
      >
        <span class="nav-icon"><Icon name="settings" size={16} /></span>
        <span class="nav-text">{t("app.views.settings.label")}</span>
      </button>
    </div>
  </aside>

  {#if sidebarOpen}
    <button
      type="button"
      class="sidebar-scrim"
      aria-label={t("app.nav.close")}
      onclick={() => (sidebarOpen = false)}
    ></button>
  {/if}

  <div class="workspace">
    <header class="topbar">
      <div class="topbar-left">
        <button
          type="button"
          class="icon-button menu-toggle"
          aria-label={t("app.nav.open")}
          onclick={() => (sidebarOpen = true)}
        >
          <Icon name="menu" size={17} />
        </button>
        <div class="page-id">
          <span class="eyebrow">{currentGroup}</span>
          <span class="page-name">{t(`app.views.${currentDef.id}.label`)}</span>
        </div>
      </div>

      <div class="topbar-right">
        <ScanSwitcher
          {scans}
          {selectedId}
          {drives}
          disabled={swhitching}
          onselect={(id) => void selectScan(id)}
        />
        <ReportMenu
          view={view}
          snapshotId={selectedId}
          snapshotRoot={snapshotRoot}
          scopeId={scopeId}
          scopePath={scopePath}
          chartHost={treemapHost}
          canExportImage={canExportImage}
          tiles={tiles}
          colorMode={colorMode}
          onimport={handleReportImport}
          onnotice={showToast}
        />
        <button
          type="button"
          class="icon-button search-button"
          class:active={searchOpen}
          disabled={!selectedId}
          aria-pressed={searchOpen}
          aria-label={t("app.header.search")}
          title={t("app.header.searchHint")}
          onclick={toggleSearch}
        >
          <Icon name="search" size={16} />
          <span class="kbd">/</span>
        </button>
        <button type="button" class="action primary new-scan" onclick={openLauncher}>
          <Icon name="plus" size={15} />
          <span class="btn-label">{t("app.header.newScan")}</span>
        </button>
      </div>
    </header>

    <div class="content">
      {#if searchOpen && selectedId}
        <section class="search-panel">
          <div class="panel-head">
            <div class="panel-title">
              <span class="panel-icon"><Icon name="search" size={15} /></span>
              <h2>{t("app.header.search")}</h2>
              <span class="kbd kbd-inline">Ctrl K</span>
            </div>
            <button
              type="button"
              class="icon-button"
              aria-label={t("app.header.closeSearch")}
              onclick={() => (searchOpen = false)}
            >
              <Icon name="x" size={16} />
            </button>
          </div>
          <SearchPanel scanId={selectedId} scope={scopeId} onselect={openNode} bind:q={searchQuery} />
        </section>
      {/if}

      {#if view === "dashboard"}
        <main class="page page-dashboard">
          <div class="page-head">
            <p class="subtitle">
              {t("app.dashboard.subtitle")}
            </p>
          </div>

          <div class="stat-grid">
            <article class="stat">
              <span class="stat-label">{t("app.dashboard.filesystems")}</span>
              <strong>{formatNumber(drives.length)}</strong>
              <span class="stat-meta">{t("app.dashboard.totalCapacity", { size: formatBytes(totalCapacity) })}</span>
            </article>
            <article class="stat">
              <span class="stat-label">{t("app.dashboard.snapshots")}</span>
              <strong>{formatNumber(completedScans.length)}</strong>
              <span class="stat-meta">
                {#if scans.length > completedScans.length}
                  {t("app.dashboard.inProgress", { count: scans.length - completedScans.length })}
                {:else}
                  {t("app.dashboard.allComplete")}
                {/if}
              </span>
            </article>
            <article class="stat">
              <span class="stat-label">{t("app.dashboard.latestIndex")}</span>
              <strong>{newestCompleted ? formatBytes(newestCompleted.bytesAlloc) : "—"}</strong>
              <span class="stat-meta">
                {#if newestCompleted}
                  {formatAgo(timestampOf(newestCompleted))}
                {:else}
                  {t("app.dashboard.noSnapshotYet")}
                {/if}
              </span>
            </article>
            <article class="stat">
              <span class="stat-label">{t("app.dashboard.coverage")}</span>
              <strong>{t("app.dashboard.coverageValue", { covered: coveredDriveCount, total: drives.length })}</strong>
              <span class="stat-meta">{t("app.dashboard.coverageMeta")}</span>
            </article>
          </div>

          <section class="panel">
            <div class="panel-head">
              <div class="panel-title">
                <span class="panel-icon"><Icon name="hard-drive" size={15} /></span>
                <h2>{t("app.dashboard.mountedDrives")}</h2>
              </div>
              <div class="panel-tools">
                <span class="pill">{viewSummary}</span>
              </div>
            </div>
            <div class="view-host">
              <DrivesDashboard
                {scans}
                {drives}
                hostRoot={drivesHostRoot}
                warning={drivesWarning}
                error={drivesError}
                loading={drivesLoading}
                onrefresh={loadDrives}
                onopen={openScan}
                oncreated={handleCreated}
              />
            </div>
          </section>
        </main>
      {:else if view === "settings"}
        <main class="page page-settings">
          <SettingsPanel
            {scans}
            {selectedId}
            {drives}
            {health}
            {healthError}
            {theme}
            ontheme={chooseTheme}
            {layout}
            onlayout={chooseLayout}
            onopen={openManagedScan}
            onchanged={handleScansChanged}
          />
        </main>
      {:else if view === "docker"}
        <main class="page page-solo">
          <div class="page-head">
            <p class="subtitle">
              {t("app.docker.subtitle")}
            </p>
            <span class="pill">{t("app.docker.readOnly")}</span>
          </div>
          <section class="panel panel-fill">
            <div class="view-host">
              <DockerPanel
                scanId={selectedId ?? undefined}
                onreveal={(nodeId) => {
                  scopeId = nodeId;
                }}
              />
            </div>
            {#if sideTreeNodeId !== null}
              <section class="side-tree-panel">
                <div class="panel-head">
                  <div class="panel-title">
                    <span class="panel-icon"><Icon name="layers" size={15} /></span>
                    <h2>{t("app.docker.overlayTree")}</h2>
                  </div>
                  <button
                    type="button"
                    class="icon-button"
                    onclick={() => (sideTreeNodeId = null)}
                    aria-label={t("app.docker.closeTree")}
                  >
                    <Icon name="x" size={16} />
                  </button>
                </div>
                <div class="view-host">
                  {#if sideTreeNodeId !== null && tree && (tree.children ?? []).length > 0}
                    <Icicle root={tree} onselect={() => (sideTreeNodeId = null)} />
                  {:else if sideTreeNodeId !== null}
                    <p class="state">{t("app.docker.noTreeData")}</p>
                  {/if}
                </div>
              </section>
            {/if}
          </section>
        </main>
      {:else if view === "schedules"}
        <main class="page page-solo">
          <div class="page-head">
            <p class="subtitle">{t("app.schedules.subtitle")}</p>
            <span class="pill">{viewSummary}</span>
          </div>
          <section class="panel panel-fill">
            <div class="view-host">
              <SchedulesPanel />
            </div>
          </section>
        </main>
      {:else if view === "duplicates" && selectedId}
        <main class="page page-solo">
          <div class="page-head">
            <p class="subtitle">
              {t("app.duplicates.subtitle")}
            </p>
            <span class="pill">{viewSummary}</span>
          </div>
          <section class="panel panel-fill">
            <div class="view-host">
              <DuplicatesPanel scanId={selectedId} scope={scopeId} />
            </div>
          </section>
        </main>
      {:else if view === "diff" && selectedId}
        <main class="page page-solo">
          <div class="page-head">
            <p class="subtitle">{t("app.diff.subtitle")}</p>
            <span class="pill">{viewSummary}</span>
          </div>
          <section class="panel panel-fill">
            <div class="view-host">
              <DiffPanel scanId={selectedId} {scans} />
            </div>
          </section>
        </main>
      {:else if !selectedId}
        <main class="empty-main">
          <section class="empty-card">
            <Logo size={48} />
            <h2>{t("app.empty.title")}</h2>
            <p>{t("app.empty.body")}</p>
            <button type="button" class="action primary" onclick={openLauncher}>
              <Icon name="plus" size={15} />
              {t("app.header.newScan")}
            </button>
          </section>
        </main>
      {:else}
        <main
          class="split"
          class:resizing={resizingTree}
          bind:this={splitEl}
          style={`--tree-share: ${(treeShare * 100).toFixed(3)}%`}
        >
          <section class="panel panel-viz">
            <div class="panel-head">
              <div class="panel-title">
                <span class="panel-icon"><Icon name={currentDef.icon} size={15} /></span>
                <div class="crumbs">
                  <Breadcrumb path={scopePath} onnavigate={navigate} />
                </div>
              </div>
              <div class="panel-tools">
                <div class="drive-stats">
                  <DriveStats drive={activeDrive} />
                </div>
                {#if view === "treemap"}
                  <div class="segmented" role="group" aria-label={t("app.explore.colourMode")}>
                    <button
                      type="button"
                      class:active={colorMode === "size"}
                      title={t("app.explore.colourBySize")}
                      onclick={() => (colorMode = "size")}
                    >
                      <Icon name="pie-chart" size={12} />
                      {t("app.explore.size")}
                    </button>
                    <button
                      type="button"
                      class:active={colorMode === "ext"}
                      title={t("app.explore.colourByExtension")}
                      onclick={() => (colorMode = "ext")}
                    >
                      <Icon name="file" size={12} />
                      {t("app.explore.extension")}
                    </button>
                  </div>
                {/if}
                {#if loading || tileBusy}
                  <span class="busy" role="status" aria-label={t("app.explore.loadingView")}>
                    <Spinner size={12} label={t("app.explore.loadingView")} />
                    <span>{t("app.explore.loading")}</span>
                  </span>
                {/if}
                <span class="pill">{viewSummary}</span>
              </div>
            </div>
            <div class="view-host" class:stacked={view === "extensions"} bind:this={treemapHost}>
              {#if view === "treemap"}
                {#if loading && tiles.length === 0}
                  <p class="state" role="status" aria-label={t("app.explore.loadingTiles")}>
                    <Spinner size={16} label={t("app.explore.loadingTiles")} />
                    <span>{t("app.explore.loadingTilesEllipsis")}</span>
                  </p>
                {:else if error}
                  {@render errorLine(error)}
                {:else if tiles.length === 0}
                  <p class="state">{t("app.explore.noTiles", { scope: scopeLabel })}</p>
                {:else}
                  <Treemap {tiles} {colorMode} onselect={openTile} />
                {/if}
              {:else if isHierarchyView}
                {#if viewLoading}
                  <p class="state" role="status" aria-label={t("app.explore.loadingHierarchy")}>
                    <Spinner size={16} label={t("app.explore.loadingHierarchy")} />
                    <span>{t("app.explore.loadingHierarchyEllipsis")}</span>
                  </p>
                {:else if viewError}
                  {@render errorLine(viewError)}
                {:else if tree}
                  {#if (tree.children ?? []).length > 0}
                    {#if view === "sunburst"}
                      <Sunburst root={tree} onselect={openHierarchy} />
                    {:else if view === "icicle"}
                      <Icicle root={tree} onselect={openHierarchy} />
                    {:else}
                      <Bubble root={tree} onselect={openHierarchy} />
                    {/if}
                  {:else}
                    <p class="state">{t("app.explore.noChildren", { scope: scopeLabel })}</p>
                  {/if}
                {:else}
                  <p class="state">{t("app.explore.noChildren", { scope: scopeLabel })}</p>
                {/if}
              {:else if view === "bars"}
                {#if viewLoading}
                  <p class="state" role="status" aria-label={t("app.explore.loadingNodes")}>
                    <Spinner size={16} label={t("app.explore.loadingNodes")} />
                    <span>{t("app.explore.loadingNodesEllipsis")}</span>
                  </p>
                {:else if viewError}
                  {@render errorLine(viewError)}
                {:else if topNodes.length === 0}
                  <p class="state">{t("app.explore.noNodes", { scope: scopeLabel })}</p>
                {:else}
                  <Bars items={topNodes} onselect={openNode} />
                {/if}
              {:else if view === "heatmap"}
                {#if viewLoading}
                  <p class="state" role="status" aria-label={t("app.explore.loadingHeatmap")}>
                    <Spinner size={16} label={t("app.explore.loadingHeatmap")} />
                    <span>{t("app.explore.loadingHeatmapEllipsis")}</span>
                  </p>
                {:else if viewError}
                  {@render errorLine(viewError)}
                {:else if heatmapData}
                  <Heatmap heatmap={heatmapData} />
                {:else}
                  <p class="state">{t("app.explore.noData", { scope: scopeLabel })}</p>
                {/if}
              {:else if view === "histogram"}
                {#if viewLoading}
                  <p class="state" role="status" aria-label={t("app.explore.loadingHistogram")}>
                    <Spinner size={16} label={t("app.explore.loadingHistogram")} />
                    <span>{t("app.explore.loadingHistogramEllipsis")}</span>
                  </p>
                {:else if viewError}
                  {@render errorLine(viewError)}
                {:else if histogram.length === 0}
                  <p class="state">{t("app.explore.noData", { scope: scopeLabel })}</p>
                {:else}
                  <Histogram items={histogram} />
                {/if}
              {:else if view === "extensions"}
                {#if viewLoading}
                  <p class="state" role="status" aria-label={t("app.explore.loadingBreakdown")}>
                    <Spinner size={16} label={t("app.explore.loadingBreakdown")} />
                    <span>{t("app.explore.loadingBreakdownEllipsis")}</span>
                  </p>
                {:else if viewError}
                  {@render errorLine(viewError)}
                {:else if histogram.length === 0}
                  <p class="state">{t("app.explore.noData", { scope: scopeLabel })}</p>
                {:else}
                  <FileTypes
                    items={histogram}
                    selected={extGroup}
                    onselect={(group) => (extGroup = group)}
                  />
                  {#if extItems.length === 0}
                    <p class="state">{t("app.explore.noFilesOfType", { scope: scopeLabel })}</p>
                  {:else}
                    <Breakdown items={extItems} title={breakdownTitle} />
                  {/if}
                {/if}
              {:else}
                {#if viewLoading}
                  <p class="state" role="status" aria-label={t("app.explore.loadingBreakdown")}>
                    <Spinner size={16} label={t("app.explore.loadingBreakdown")} />
                    <span>{t("app.explore.loadingBreakdownEllipsis")}</span>
                  </p>
                {:else if viewError}
                  {@render errorLine(viewError)}
                {:else if histogram.length === 0}
                  <p class="state">{t("app.explore.noData", { scope: scopeLabel })}</p>
                {:else}
                  <Breakdown items={histogram} title={breakdownTitle} />
                {/if}
              {/if}
            </div>
          </section>

          <div
            class="split-resizer"
            class:dragging={resizingTree}
            role="slider"
            aria-orientation="vertical"
            aria-label={t("app.explore.treeWidth")}
            aria-valuemin={Math.round(MIN_TREE_SHARE * 100)}
            aria-valuemax={Math.round(MAX_TREE_SHARE * 100)}
            aria-valuenow={Math.round(treeShare * 100)}
            aria-valuetext={formatPercent(treeShare * 100, 0)}
            tabindex="0"
            title={t("app.explore.resizeHint")}
            onpointerdown={startTreeResize}
            onpointermove={moveTreeResize}
            onpointerup={endTreeResize}
            onpointercancel={endTreeResize}
            ondblclick={resetTreeShare}
            onkeydown={handleTreeResizerKeydown}
          >
            <span class="split-grip" aria-hidden="true"></span>
          </div>

          <section class="panel panel-tree">
            <div class="panel-head">
              <div class="panel-title">
                <span class="panel-icon"><Icon name="list" size={15} /></span>
                <h2>{t("app.explore.tree")}</h2>
              </div>
              <div class="panel-tools">
                <span class="pill">{t("common.items", { count: childTotal })}</span>
                {#if childBusy}
                  <Spinner size={12} label={t("app.explore.loadingItems")} />
                {/if}
              </div>
            </div>
            <RankedTable
              scanId={selectedId}
              root={treeRoot}
              path={scopePathIds}
              scope={scopeId}
              onselect={openNode}
            />
          </section>
        </main>
      {/if}
    </div>

    <footer class="statusbar">
      <a
        class="footer-link"
        href="#view=settings"
        onclick={(event) => {
          event.preventDefault();
          go("settings");
        }}
      >
        {activeTheme.name}
      </a>
    </footer>
  </div>

  {#if swhitching}
    <div class="overlay" role="status" aria-label={t("app.loadingSnapshot")}>
      <div class="overlay-card">
        <Spinner size={26} label={t("app.loadingSnapshot")} />
        <span>{t("app.loadingSnapshotEllipsis")}</span>
      </div>
    </div>
  {/if}

  {#if launcherOpen}
    <Modal
      title={t("app.header.newScan")}
      subtitle={t("app.launcher.subtitle")}
      onclose={() => (launcherOpen = false)}
    >
      <ScanLauncher oncreated={handleLauncherCreated} />
    </Modal>
  {/if}

  {#if reportView}
    <Modal
      title={t("app.importedReport.title")}
      subtitle={t("app.importedReport.subtitle", { type: reportTypeLabel(reportView.type), view: reportView.view })}
      onclose={() => (reportView = null)}
      wide
    >
      <ReportViewer report={reportView} />
    </Modal>
  {/if}

  {#if toast}
    <div class="toast" role="status">{toast}</div>
  {/if}

  <ScanProgressPanel onfinished={handleScanFinished} />
</div>

<style>
  .shell {
    display: flex;
    height: 100%;
    min-height: 0;
  }

  /* ---------------------------------------------------------------- sidebar */

  .sidebar {
    position: relative;
    z-index: 20;
    display: flex;
    flex: none;
    flex-direction: column;
    width: var(--sidebar-w);
    min-height: 0;
    border-inline-end: 1px solid var(--border);
    background: var(--sidebar);
  }

  .sidebar-brand {
    display: flex;
    flex: none;
    align-items: center;
    gap: 0.6rem;
    height: var(--topbar-h);
    padding: 0 0.9rem;
    border-bottom: 1px solid var(--border);
  }

  .brand-text {
    display: flex;
    flex-direction: column;
    min-width: 0;
    line-height: 1.1;
  }

  .brand-text strong {
    font-size: 0.95rem;
    letter-spacing: -0.01em;
  }

  .brand-text span {
    color: var(--subtle);
    font-size: 0.6rem;
    font-weight: 600;
    letter-spacing: 0.14em;
    text-transform: uppercase;
  }

  .sidebar-brand .sidebar-close {
    display: none;
    margin-inline-start: auto;
  }

  .sidebar-nav {
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 1.05rem;
    min-height: 0;
    padding: 0.9rem 0.6rem;
    overflow: auto;
  }

  .nav-group {
    display: flex;
    flex-direction: column;
    gap: 0.1rem;
  }

  .nav-label {
    padding: 0 0.55rem 0.3rem;
    color: var(--subtle);
    font-size: 0.6rem;
    font-weight: 600;
    letter-spacing: 0.13em;
    text-transform: uppercase;
  }

  .nav-item {
    display: flex;
    align-items: center;
    gap: 0.55rem;
    width: 100%;
    padding: 0.48rem 0.55rem;
    border: 1px solid transparent;
    border-radius: var(--radius-sm);
    background: none;
    color: var(--muted);
    font: inherit;
    font-size: 0.79rem;
    text-align: start;
    cursor: pointer;
    transition:
      background 120ms ease,
      border-color 120ms ease,
      color 120ms ease;
  }

  .nav-icon {
    display: inline-flex;
    flex: none;
    opacity: 0.9;
  }

  .nav-item:hover {
    background: var(--sidebar-2);
    color: var(--text);
  }

  .nav-item.active {
    border-color: color-mix(in srgb, var(--accent) 24%, transparent);
    background: var(--sidebar-active);
    color: var(--text);
  }

  .nav-item.active .nav-icon {
    color: var(--accent);
    opacity: 1;
  }

  .nav-text {
    overflow: hidden;
    min-width: 0;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .nav-badge {
    margin-inline-start: auto;
    padding: 0.05rem 0.35rem;
    border: 1px solid var(--border);
    border-radius: 999px;
    color: var(--subtle);
    font-size: 0.58rem;
    font-weight: 700;
    letter-spacing: 0.06em;
  }

  .sidebar-footer {
    display: flex;
    flex: none;
    flex-direction: column;
    gap: 0.35rem;
    padding: 0.6rem;
    border-top: 1px solid var(--border);
  }

  .sidebar-scrim {
    position: fixed;
    inset: 0;
    z-index: 15;
    padding: 0;
    border: 0;
    background: var(--overlay);
  }

  /* --------------------------------------------------------------- topbar */

  .workspace {
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
    min-height: 0;
  }

  .topbar {
    display: flex;
    flex: none;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    height: var(--topbar-h);
    padding: 0 1rem;
    border-bottom: 1px solid var(--border);
    background: color-mix(in srgb, var(--panel) 55%, var(--bg));
  }

  .topbar-left,
  .topbar-right {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    min-width: 0;
  }

  .page-id {
    display: flex;
    flex-direction: column;
    min-width: 0;
    line-height: 1.15;
  }

  .eyebrow {
    color: var(--subtle);
    font-size: 0.58rem;
    font-weight: 600;
    letter-spacing: 0.13em;
    text-transform: uppercase;
  }

  .page-name {
    overflow: hidden;
    font-size: 0.9rem;
    font-weight: 600;
    letter-spacing: -0.01em;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .topbar .menu-toggle {
    display: none;
  }

  .icon-button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.35rem;
    height: 2.1rem;
    min-width: 2.1rem;
    padding: 0 0.5rem;
    border: 1px solid var(--border);
    border-radius: var(--radius-sm);
    background: var(--panel);
    color: var(--muted);
    font: inherit;
    font-size: 0.74rem;
    cursor: pointer;
    transition:
      background 120ms ease,
      border-color 120ms ease,
      color 120ms ease;
  }

  .icon-button:hover:not(:disabled) {
    border-color: var(--border-strong);
    background: var(--panel-2);
    color: var(--text);
  }

  .icon-button:disabled {
    opacity: 0.45;
    cursor: default;
  }

  .icon-button.active {
    border-color: color-mix(in srgb, var(--accent) 45%, transparent);
    background: color-mix(in srgb, var(--accent) 10%, transparent);
    color: var(--accent);
  }

  .kbd {
    padding: 0.02rem 0.28rem;
    border: 1px solid var(--border);
    border-radius: 4px;
    background: var(--panel-2);
    color: var(--subtle);
    font-family: var(--font-mono);
    font-size: 0.62rem;
    line-height: 1.4;
  }

  .kbd-inline {
    margin-inline-start: 0.15rem;
  }

  .action {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.35rem;
    height: 2.1rem;
    padding: 0 0.75rem;
    border: 1px solid var(--border);
    border-radius: var(--radius-sm);
    background: var(--panel);
    color: var(--text);
    font: inherit;
    font-size: 0.76rem;
    font-weight: 500;
    white-space: nowrap;
    cursor: pointer;
    transition:
      background 120ms ease,
      border-color 120ms ease,
      color 120ms ease;
  }

  .action:hover:not(:disabled) {
    border-color: var(--border-strong);
    background: var(--panel-2);
  }

  .action.primary {
    border-color: var(--accent);
    background: var(--accent);
    color: var(--accent-contrast);
    font-weight: 600;
  }

  .action.primary:hover:not(:disabled) {
    border-color: var(--accent-hover);
    background: var(--accent-hover);
  }

  .action:disabled {
    opacity: 0.5;
    cursor: default;
  }

  /* --------------------------------------------------------------- content */

  .content {
    display: flex;
    flex: 1;
    flex-direction: column;
    min-height: 0;
    overflow: hidden;
  }

  .search-panel {
    display: flex;
    flex: none;
    flex-direction: column;
    max-height: 46vh;
    margin: 0.75rem 0.75rem 0;
    overflow: hidden;
    border: 1px solid var(--border);
    border-radius: var(--radius);
    background: var(--panel);
    box-shadow: var(--shadow-sm);
  }

  .page {
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 0.9rem;
    min-height: 0;
    padding: 1rem;
    overflow: auto;
  }

  .page-dashboard > .panel {
    flex: none;
  }

  .page-head {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 1rem;
  }

  .subtitle {
    max-width: 54rem;
    margin: 0;
    color: var(--muted);
    font-size: 0.8rem;
    line-height: 1.5;
  }

  .page-solo {
    overflow: hidden;
  }

  .page-solo .panel-fill {
    flex: 1;
    min-height: 0;
  }

  .page-settings {
    padding: 0;
    overflow: hidden;
  }

  .stat-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(11rem, 1fr));
    gap: 0.75rem;
  }

  .stat {
    display: flex;
    flex-direction: column;
    gap: 0.15rem;
    padding: 0.8rem 0.9rem;
    border: 1px solid var(--border);
    border-radius: var(--radius);
    background: var(--panel);
  }

  .stat-label {
    color: var(--subtle);
    font-size: 0.6rem;
    font-weight: 600;
    letter-spacing: 0.12em;
    text-transform: uppercase;
  }

  .stat strong {
    font-size: 1.4rem;
    font-weight: 650;
    letter-spacing: -0.02em;
    font-variant-numeric: tabular-nums;
  }

  .stat-meta {
    color: var(--muted);
    font-size: 0.7rem;
  }

  /* ---------------------------------------------------------------- panels */

  .panel {
    display: flex;
    flex-direction: column;
    min-height: 0;
    overflow: hidden;
    border: 1px solid var(--border);
    border-radius: var(--radius);
    background: var(--panel);
  }

  .panel-head {
    display: flex;
    flex: none;
    flex-wrap: nowrap;
    align-items: center;
    justify-content: space-between;
    gap: 0.75rem;
    min-width: 0;
    min-height: 2.9rem;
    padding: 0.5rem 0.7rem;
    border-bottom: 1px solid var(--border);
    background: color-mix(in srgb, var(--panel) 92%, var(--panel-2));
    container-type: inline-size;
  }

  .panel-title {
    display: flex;
    flex: 1 1 auto;
    align-items: center;
    gap: 0.5rem;
    min-width: 0;
    overflow: hidden;
  }

  .panel-title h2 {
    margin: 0;
    color: var(--muted);
    font-size: 0.7rem;
    font-weight: 600;
    letter-spacing: 0.1em;
    text-transform: uppercase;
  }

  .panel-icon {
    display: inline-flex;
    flex: none;
    align-items: center;
    justify-content: center;
    width: 1.6rem;
    height: 1.6rem;
    border-radius: 7px;
    background: color-mix(in srgb, var(--accent) 10%, transparent);
    color: var(--accent);
  }

  .panel-tools {
    display: flex;
    flex: 0 1 auto;
    flex-wrap: nowrap;
    align-items: center;
    justify-content: flex-end;
    gap: 0.45rem;
    min-width: 0;
    overflow: clip;
    overflow-clip-margin: 4px;
  }

  .drive-stats {
    display: flex;
    min-width: 0;
  }

  @container (max-width: 820px) {
    .drive-stats {
      display: none;
    }
  }

  .pill {
    display: inline-flex;
    align-items: center;
    gap: 0.3rem;
    padding: 0.16rem 0.5rem;
    border: 1px solid var(--border);
    border-radius: 999px;
    background: var(--panel-2);
    color: var(--muted);
    font-size: 0.67rem;
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
  }

  .split {
    display: grid;
    flex: 1;
    grid-template-columns: minmax(0, 1fr) 0.75rem minmax(0, var(--tree-share, 33.333%));
    min-height: 0;
    padding: 0.75rem;
    overflow: hidden;
  }

  .split.resizing {
    cursor: col-resize;
    user-select: none;
  }

  .split-resizer {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 0.75rem;
    min-height: 0;
    padding: 0;
    border: none;
    background: none;
    color: inherit;
    cursor: col-resize;
    touch-action: none;
    appearance: none;
  }

  .split-resizer::before {
    position: absolute;
    top: 0;
    bottom: 0;
    left: 50%;
    width: 2px;
    border-radius: 2px;
    background: transparent;
    content: "";
    transform: translateX(-50%);
    transition: background 120ms ease;
  }

  .split-grip {
    position: relative;
    width: 2px;
    height: 2rem;
    border-radius: 2px;
    background: var(--border);
    transition: background 120ms ease;
  }

  .split-resizer:hover::before,
  .split-resizer:focus-visible::before,
  .split-resizer.dragging::before {
    background: color-mix(in srgb, var(--accent) 45%, transparent);
  }

  .split-resizer:hover .split-grip,
  .split-resizer:focus-visible .split-grip,
  .split-resizer.dragging .split-grip {
    background: var(--accent);
  }

  .split-resizer:focus-visible {
    outline: none;
  }

  .panel-viz,
  .panel-tree {
    min-height: 0;
  }

  .view-host {
    position: relative;
    display: flex;
    flex: 1;
    min-height: 0;
    overflow: hidden;
  }

  .view-host.stacked {
    flex-direction: column;
  }

  .crumbs {
    display: flex;
    flex: 1 1 auto;
    min-width: 0;
    overflow: hidden;
    container-type: inline-size;
  }

  .segmented {
    display: inline-flex;
    padding: 2px;
    border: 1px solid var(--border);
    border-radius: var(--radius-sm);
    background: var(--panel-2);
  }

  .segmented button {
    display: inline-flex;
    align-items: center;
    gap: 0.28rem;
    padding: 0.22rem 0.5rem;
    border: 0;
    border-radius: 6px;
    background: none;
    color: var(--muted);
    font: inherit;
    font-size: 0.69rem;
    cursor: pointer;
  }

  .segmented button:hover {
    color: var(--text);
  }

  .segmented button.active {
    background: var(--accent);
    color: var(--accent-contrast);
    font-weight: 600;
  }

  .busy {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    color: var(--muted);
    font-size: 0.72rem;
    white-space: nowrap;
  }

  .state {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.45rem;
    margin: auto;
    padding: 1rem;
    color: var(--muted);
  }

  .state.err {
    color: var(--err);
  }

  .error-fix {
    color: inherit;
    text-decoration: underline;
    text-underline-offset: 2px;
  }

  .side-tree-panel {
    display: flex;
    flex: none;
    flex-direction: column;
    min-height: 12rem;
    border-top: 1px solid var(--border);
  }

  .empty-main {
    display: flex;
    flex: 1;
    align-items: center;
    justify-content: center;
    padding: 1.5rem;
  }

  .empty-card {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.6rem;
    width: min(28rem, 90vw);
    padding: 2rem 1.5rem;
    border: 1px solid var(--border);
    border-radius: 16px;
    background: var(--panel);
    text-align: center;
    box-shadow: var(--shadow-sm);
  }

  .empty-card h2 {
    margin: 0;
    font-size: 1.05rem;
  }

  .empty-card p {
    margin: 0 0 0.4rem;
    color: var(--muted);
    font-size: 0.82rem;
    line-height: 1.5;
  }

  /* -------------------------------------------------------------- statusbar */

  .statusbar {
    display: flex;
    flex: none;
    align-items: center;
    justify-content: flex-end;
    gap: 1rem;
    padding: 0.4rem 1rem;
    border-top: 1px solid var(--border);
    background: var(--panel);
    color: var(--muted);
    font-size: 0.67rem;
  }

  .footer-link {
    color: inherit;
    text-decoration: none;
  }

  .footer-link:hover,
  .footer-link:focus-visible {
    color: var(--text);
    text-decoration: underline;
  }

  .overlay {
    position: fixed;
    inset: 0;
    z-index: 40;
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--overlay);
  }

  .overlay-card {
    display: flex;
    align-items: center;
    gap: 0.65rem;
    padding: 0.9rem 1.2rem;
    border: 1px solid var(--border);
    border-radius: var(--radius);
    background: var(--panel);
    color: var(--text);
    font-size: 0.85rem;
    box-shadow: var(--shadow-lg);
  }

  .toast {
    position: fixed;
    inset-inline-end: 1rem;
    bottom: 2.6rem;
    z-index: 90;
    max-width: min(28rem, calc(100vw - 2rem));
    padding: 0.6rem 0.8rem;
    border: 1px solid var(--border);
    border-radius: 8px;
    background: var(--panel-2);
    color: var(--text);
    font-size: 0.78rem;
    box-shadow: var(--shadow-lg);
  }

  /* ------------------------------------------------------------- responsive */

  @media (max-width: 1080px) {
    .split {
      grid-template-columns: minmax(0, 1fr);
      grid-template-rows: minmax(0, 1.35fr) minmax(0, 1fr);
      row-gap: 0.75rem;
    }

    .split-resizer {
      display: none;
    }
  }

  @media (max-width: 900px) {
    .sidebar {
      position: fixed;
      inset-block: 0;
      inset-inline-start: 0;
      width: min(18rem, 86vw);
      transform: translateX(-102%);
      transition: transform 180ms ease;
      box-shadow: var(--shadow-lg);
    }

    :global([dir="rtl"]) .sidebar {
      transform: translateX(102%);
    }

    .sidebar.open,
    :global([dir="rtl"]) .sidebar.open {
      transform: translateX(0);
    }

    .sidebar-brand .sidebar-close,
    .topbar .menu-toggle {
      display: inline-flex;
    }

    .split {
      display: flex;
      flex-direction: column;
      gap: 0.6rem;
      overflow: auto;
    }

    .panel-viz {
      min-height: 62vh;
    }

    .panel-tree {
      min-height: 46vh;
    }
  }

  @media (max-width: 720px) {
    .topbar {
      gap: 0.5rem;
      padding: 0 0.6rem;
    }

    .topbar-right {
      gap: 0.35rem;
    }

    .page-id .eyebrow {
      display: none;
    }

    .search-button .kbd {
      display: none;
    }

    .new-scan .btn-label {
      display: none;
    }

    .page-head {
      flex-direction: column;
    }

    .stat-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  @media (max-width: 560px) {
    .page {
      padding: 0.75rem;
    }

    .split {
      padding: 0.5rem;
    }

    .stat-grid {
      grid-template-columns: 1fr;
    }

    .panel-tools .pill {
      display: none;
    }
  }
</style>
