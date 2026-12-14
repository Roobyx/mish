<script lang="ts">
  import type { DriveInfo, DriveStats, ScanSummary } from "@mish/api-types";
  import { createScan, errorDocs, errorMessage } from "../lib/api.js";
  import {
    formatAgo,
    formatBytes,
    formatCount,
    formatNumber,
    formatPercent,
    percent,
  } from "../lib/format.js";
  import { t } from "../lib/i18n/state.svelte.js";
  import { isSystemMount, mountLabel, orderMounts } from "../lib/mounts.js";
  import { usageColor } from "../lib/color.js";

  import Icon from "./Icon.svelte";
  import Spinner from "./Spinner.svelte";

  interface Props {
    scans: ScanSummary[];
    drives: DriveInfo[];
    hostRoot: string;
    warning: string | null;
    error: unknown;
    loading: boolean;
    onrefresh: () => void;
    onopen: (scanId: string) => void;
    oncreated: (scanId: string) => void;
  }

  interface Fact {
    label: string;
    value: string;
  }

  interface Card {
    key: string;
    drive: DriveInfo;
    label: string;
    system: boolean;
    total: number;
    free: number;
    used: number;
    usedPct: number;
    hasCapacity: boolean;
    scannId: string | null;
    scannBytes: number;
    scannAgo: string;
    scanDisabled: boolean;
    scanLabel: string;
    temperatureLabel: string;
    temperatureClass: string;
    facts: Fact[];
  }

  type CardTab = "usage" | "details";

  let { scans, drives, hostRoot, warning, error, loading, onrefresh, onopen, oncreated }: Props =
    $props();

  let scanning = $state<string | null>(null);
  let scanError = $state<unknown>(null);
  let tabs = $state<Record<string, CardTab>>({});

  function tabOf(key: string): CardTab {
    return tabs[key] ?? "usage";
  }

  function setTab(key: string, tab: CardTab): void {
    tabs = { ...tabs, [key]: tab };
  }

  function timestampOf(scan: ScanSummary): number {
    return scan.finishedAtMs ?? scan.startedAtMs;
  }

  /** Newest completed snapshot whose root is exactly this drive. */
  function scanFor(containerPath: string, all: ScanSummary[]): ScanSummary | null {
    let found: ScanSummary | null = null;
    for (const scan of all) {
      if (scan.state !== "completed") continue;
      if (!scan.roots.includes(containerPath)) continue;
      if (!found || timestampOf(scan) > timestampOf(found)) found = scan;
    }
    return found;
  }

  /** True while a scan of this filesystem is in flight, whoever started it. */
  function scanRunning(containerPath: string, all: ScanSummary[]): boolean {
    return all.some(
      (scan) => scan.state === "running" && scan.roots.includes(containerPath),
    );
  }

  function modelOf(stats: DriveStats): string {
    const vendor = stats.vendor?.trim() ?? "";
    const model = stats.model?.trim() ?? "";
    const usefulVendor = vendor === "ATA" ? "" : vendor;
    if (usefulVendor.length > 0 && model.length > 0 && !model.startsWith(usefulVendor)) {
      return `${usefulVendor} ${model}`;
    }
    return model || usefulVendor;
  }

  function diskKind(stats: DriveStats): string {
    if (stats.rotational === true) return t("drives.kinds.hdd");
    if (stats.rotational === false) return t("drives.kinds.ssd");
    return "";
  }

  /** Rows for the details tab; absent counters are simply not rendered. */
  function factsOf(drive: DriveInfo): Fact[] {
    const stats = drive.stats;
    if (!stats) return [];
    const facts: Fact[] = [];

    const model = modelOf(stats);
    if (model) facts.push({ label: t("drives.facts.model"), value: model });
    if (stats.serial) facts.push({ label: t("drives.facts.serial"), value: stats.serial });
    if (stats.kernelName) facts.push({ label: t("drives.facts.device"), value: stats.kernelName });
    if (stats.backingDevices && stats.backingDevices.length > 0) {
      facts.push({ label: t("drives.facts.backedBy"), value: stats.backingDevices.join(", ") });
    }

    const kind = diskKind(stats);
    if (kind) facts.push({ label: t("drives.facts.type"), value: kind });
    if (stats.transport) facts.push({ label: t("drives.facts.bus"), value: stats.transport });
    if (drive.fstype) facts.push({ label: t("drives.facts.filesystem"), value: drive.fstype });
    if (stats.logicalBlockSize !== undefined) {
      const physical = stats.physicalBlockSize;
      const size =
        physical !== undefined && physical !== stats.logicalBlockSize
          ? `${stats.logicalBlockSize} / ${physical} B`
          : `${stats.logicalBlockSize} B`;
      facts.push({ label: t("drives.facts.blockSize"), value: size });
    }

    if (stats.inodesTotal !== undefined && stats.inodesTotal > 0) {
      const usedInodes =
        stats.inodesUsed ?? Math.max(0, stats.inodesTotal - (stats.inodesFree ?? 0));
      facts.push({
        label: t("drives.facts.inodes"),
        value: t("drives.inodesValue", {
          used: formatCount(usedInodes),
          total: formatCount(stats.inodesTotal),
          percent: formatPercent(percent(usedInodes, stats.inodesTotal), 0),
        }),
      });
    }

    if (stats.bytesRead !== undefined) {
      const ops = stats.readsCompleted ?? 0;
      facts.push({
        label: t("drives.facts.read"),
        value: t("drives.ioValue", {
          size: formatBytes(stats.bytesRead),
          ops: formatCount(ops),
          count: ops,
        }),
      });
    }
    if (stats.bytesWritten !== undefined) {
      const ops = stats.writesCompleted ?? 0;
      facts.push({
        label: t("drives.facts.written"),
        value: t("drives.ioValue", {
          size: formatBytes(stats.bytesWritten),
          ops: formatCount(ops),
          count: ops,
        }),
      });
    }
    if (stats.busyPct !== undefined) {
      facts.push({
        label: t("drives.facts.busy"),
        value: t("drives.busySinceBoot", { percent: formatPercent(stats.busyPct, 0) }),
      });
    }
    if (stats.ioInProgress !== undefined && stats.ioInProgress > 0) {
      facts.push({ label: t("drives.facts.inFlight"), value: formatNumber(stats.ioInProgress) });
    }

    return facts;
  }

  function tempClassOf(celsius: number | undefined): string {
    if (celsius === undefined) return "";
    if (celsius >= 70) return "hot";
    if (celsius >= 55) return "warm";
    return "";
  }

  const cards = $derived.by(() => {
    return orderMounts(drives).map((drive) => {
      const total = drive.totalBytes ?? 0;
      const free = drive.freeBytes ?? 0;
      const used = drive.usedBytes ?? Math.max(0, total - free);
      const scan = scanFor(drive.containerPath, scans);
      const scanDisabled =
        scanning === drive.containerPath || scanRunning(drive.containerPath, scans);
      const temperatureC = drive.stats?.temperatureC;
      return {
        key: drive.containerPath,
        drive,
        label: mountLabel(drive.path),
        system: isSystemMount(drive.path),
        total,
        free,
        used,
        usedPct: percent(used, total),
        hasCapacity: total > 0,
        scannId: scan ? scan.id : null,
        scannBytes: scan ? scan.bytesAlloc : 0,
        scannAgo: scan ? formatAgo(timestampOf(scan)) : "",
        scanDisabled,
        scanLabel: scanDisabled
          ? t("drives.scanning")
          : scan
            ? t("drives.rescan")
            : t("drives.scan"),
        temperatureLabel:
          temperatureC === undefined ? "" : `${formatNumber(Math.round(temperatureC))}°C`,
        temperatureClass: tempClassOf(temperatureC),
        facts: factsOf(drive),
      } as Card;
    });
  });

  async function startScan(card: Card): Promise<void> {
    if (scanning || card.scanDisabled) return;
    scanError = null;
    scanning = card.drive.containerPath;
    try {
      const created = await createScan([card.drive.containerPath], { oneFileSystem: true });
      oncreated(created.id);
    } catch (cause) {
      scanError = cause;
    } finally {
      scanning = null;
    }
  }

  // Placeholder swapped for markup after translation, so the path never goes through {@html}.
  const SLOT = "\u0000";

  /** Split a translated message around the slot placeholder. */
  function around(text: string): [string, string] {
    const index = text.indexOf(SLOT);
    return index < 0 ? [text, ""] : [text.slice(0, index), text.slice(index + SLOT.length)];
  }
</script>

<div class="drives">
  <div class="head">
    <p class="hint">
      {#if loading}
        <span class="busy" role="status" aria-label={t("drives.reading")}>
          <Spinner size={12} label={t("drives.reading")} />
          <span>{t("drives.readingEllipsis")}</span>
        </span>
      {:else if drives.length === 0}
        {@const [before, after] = around(t("drives.noFilesystems", { path: SLOT }))}
        {before}<code dir="ltr">{hostRoot}</code>{after}
      {:else}
        {@const [before, after] = around(
          t("drives.mountedUnder", { count: drives.length, path: SLOT }),
        )}
        {before}<code dir="ltr">{hostRoot}</code>{after}
      {/if}
    </p>
    <button type="button" class="action" disabled={loading} onclick={onrefresh}>
      {t("drives.refresh")}
    </button>
  </div>

  {#if warning}
    <p class="warn">
      {t("drives.coreUnreachable", { reason: warning })}
    </p>
  {/if}

  {#if error}
    <p class="err" role="alert">
      {errorMessage(error)}
      {#if errorDocs(error)}
        <a class="error-fix" href={errorDocs(error)} target="_blank" rel="noreferrer">{t("common.howToFix")}</a>
      {/if}
    </p>
  {/if}

  {#if scanError}
    <p class="err" role="alert">
      {errorMessage(scanError)}
      {#if errorDocs(scanError)}
        <a class="error-fix" href={errorDocs(scanError)} target="_blank" rel="noreferrer">{t("common.howToFix")}</a>
      {/if}
    </p>
  {/if}

  <ul class="grid">
    {#each cards as card (card.key)}
      <li class="drive" class:system={card.system}>
        <div class="drive-head">
          <span class="drive-name" title={card.drive.path} dir="auto">
            <Icon name="hard-drive" size={15} />
            {card.label}
          </span>
          <span class="tags">
            {#if card.system}
              <span class="pill system">{t("drives.systemMount")}</span>
            {/if}
            {#if card.drive.fstype}
              <span class="pill">{card.drive.fstype}</span>
            {/if}
            {#if card.temperatureLabel}
              <span
                class="pill temp {card.temperatureClass}"
                title={t("drives.temperatureHint")}
              >
                <Icon name="thermometer" size={11} />
                {card.temperatureLabel}
              </span>
            {/if}
          </span>
        </div>

        <div class="tabs" role="group" aria-label={t("drives.cardTabs", { name: card.label })}>
          <button
            type="button"
            class="tab"
            class:on={tabOf(card.key) === "usage"}
            aria-pressed={tabOf(card.key) === "usage"}
            onclick={() => setTab(card.key, "usage")}
          >
            {t("drives.tabs.usage")}
          </button>
          <button
            type="button"
            class="tab"
            class:on={tabOf(card.key) === "details"}
            aria-pressed={tabOf(card.key) === "details"}
            onclick={() => setTab(card.key, "details")}
          >
            {t("drives.tabs.details")}
          </button>
        </div>

        {#if tabOf(card.key) === "usage"}
          <div class="panel">
            {#if card.hasCapacity}
              <div class="meter" role="img" aria-label={t("drives.usedAria", { percent: formatPercent(card.usedPct, 0) })}>
                <span
                  class="fill"
                  style="width: {card.usedPct}%; background: {usageColor(card.usedPct)}"
                ></span>
              </div>
              {@const [before, after] = around(
                t("drives.freeOf", { free: SLOT, total: formatBytes(card.total) }),
              )}
              <p class="cap">
                {before}<strong>{formatBytes(card.free)}</strong>{after}
              </p>
              <p class="meta">
                {t("drives.usedPercent", {
                  used: formatBytes(card.used),
                  percent: formatPercent(card.usedPct, 0),
                })}
              </p>
            {:else}
              <div class="meter unknown"></div>
              <p class="cap">{t("drives.capacityUnavailable")}</p>
              <p class="meta">{t("drives.noFsStats")}</p>
            {/if}
          </div>
        {:else}
          <div class="panel">
            {#if card.facts.length > 0}
              <dl class="facts">
                {#each card.facts as fact (fact.label)}
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                {/each}
              </dl>
              {#if card.drive.stats?.bytesRead !== undefined}
                <p class="note">{t("drives.ioCumulative")}</p>
              {/if}
            {:else}
              <p class="empty">{t("drives.noCounters")}</p>
            {/if}
          </div>
        {/if}

        <p class="scann">
          {#if card.scannId}
            {t("drives.scannedAgo", { size: formatBytes(card.scannBytes), ago: card.scannAgo })}
          {:else}
            {t("drives.neverScanned")}
          {/if}
        </p>

        <div class="actions">
          {#if card.scannId}
            <button type="button" class="action" onclick={() => onopen(card.scannId ?? "")}>
              {t("common.open")}
            </button>
          {/if}
          <button
            type="button"
            class="action primary"
            disabled={card.scanDisabled}
            onclick={() => void startScan(card)}
          >
            {card.scanLabel}
          </button>
        </div>
      </li>
    {/each}
  </ul>
</div>

<style>
  .drives {
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 0.75rem;
    min-height: 0;
    padding: 1rem;
    overflow: auto;
  }

  .head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
  }

  .hint {
    margin: 0;
    color: var(--muted);
    font-size: 0.8rem;
  }

  .hint code {
    color: var(--text);
  }

  .busy {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    color: var(--muted);
  }

  .warn {
    margin: 0;
    color: var(--warn);
    font-size: 0.78rem;
  }

  .err {
    margin: 0;
    color: var(--err);
    font-size: 0.78rem;
  }

  .grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(15rem, 1fr));
    gap: 0.75rem;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .drive {
    display: flex;
    flex-direction: column;
    gap: 0.45rem;
    padding: 0.85rem;
    border: 1px solid var(--border);
    border-radius: 10px;
    background: var(--panel-2);
  }

  .drive.system {
    background: color-mix(in srgb, var(--panel-2) 62%, var(--panel));
    color: var(--muted);
  }

  .drive.system .drive-name {
    color: var(--muted);
    font-weight: 500;
  }

  .drive.system .meter .fill {
    opacity: 0.65;
  }

  .drive-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.5rem;
  }

  .drive-name {
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
    min-width: 0;
    overflow: hidden;
    font-size: 1rem;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .drive-name svg {
    flex: none;
    color: var(--muted);
  }

  .tags {
    display: inline-flex;
    flex: none;
    flex-wrap: wrap;
    justify-content: flex-end;
    gap: 0.3rem;
  }

  .pill {
    padding: 0.1rem 0.45rem;
    border: 1px solid var(--border);
    border-radius: 999px;
    color: var(--muted);
    font-size: 0.7rem;
    white-space: nowrap;
  }

  .pill.system {
    border-color: color-mix(in srgb, var(--warn) 30%, var(--border));
    color: color-mix(in srgb, var(--muted) 80%, var(--warn));
  }

  .pill.temp {
    display: inline-flex;
    align-items: center;
    gap: 0.2rem;
    font-variant-numeric: tabular-nums;
  }

  .pill.temp.warm {
    border-color: color-mix(in srgb, var(--warn) 35%, var(--border));
    color: var(--warn);
  }

  .pill.temp.hot {
    border-color: color-mix(in srgb, var(--err) 40%, var(--border));
    color: var(--err);
  }

  .tabs {
    display: inline-flex;
    align-self: flex-start;
    padding: 2px;
    border: 1px solid var(--border);
    border-radius: 7px;
    background: color-mix(in srgb, var(--border) 20%, transparent);
  }

  .tab {
    padding: 0.16rem 0.55rem;
    border: 0;
    border-radius: 5px;
    background: none;
    color: var(--muted);
    font: inherit;
    font-size: 0.7rem;
    line-height: 1.4;
    cursor: pointer;
  }

  .tab:hover {
    color: var(--text);
  }

  .tab:focus-visible {
    outline: 1px solid var(--accent);
    outline-offset: 1px;
  }

  .tab.on {
    background: color-mix(in srgb, var(--accent) 18%, transparent);
    color: var(--text);
  }

  .panel {
    display: flex;
    flex-direction: column;
    gap: 0.45rem;
    min-height: 3.9rem;
  }

  .facts {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    gap: 0.2rem 0.6rem;
    margin: 0;
    font-size: 0.72rem;
  }

  .facts dt {
    color: var(--muted);
  }

  .facts dd {
    margin: 0;
    overflow-wrap: anywhere;
    text-align: right;
    font-variant-numeric: tabular-nums;
  }

  .drive.system .facts dd {
    color: var(--muted);
  }

  .note,
  .empty {
    margin: 0;
    color: var(--muted);
    font-size: 0.7rem;
  }

  .note {
    opacity: 0.8;
  }

  .meter {
    height: 10px;
    overflow: hidden;
    border-radius: 999px;
    background: color-mix(in srgb, var(--border) 70%, transparent);
  }

  .meter .fill {
    display: block;
    height: 100%;
    border-radius: 999px;
    background: var(--accent);
  }

  .meter.unknown {
    opacity: 0.4;
    background: var(--border);
  }

  .cap {
    margin: 0;
    font-size: 0.9rem;
  }

  .cap strong {
    font-size: 1.05rem;
    font-variant-numeric: tabular-nums;
  }

  .meta,
  .scann {
    margin: 0;
    color: var(--muted);
    font-size: 0.75rem;
    font-variant-numeric: tabular-nums;
  }

  .actions {
    display: flex;
    gap: 0.4rem;
    margin-top: auto;
    padding-top: 0.25rem;
  }

  .action {
    padding: 0.3rem 0.7rem;
    border: 1px solid var(--border);
    border-radius: 6px;
    background: none;
    color: var(--text);
    font: inherit;
    font-size: 0.75rem;
    cursor: pointer;
  }

  .action:hover {
    border-color: var(--accent);
  }

  .action:disabled {
    opacity: 0.5;
    cursor: default;
  }

  .action.primary {
    border-color: color-mix(in srgb, var(--accent) 55%, transparent);
    background: color-mix(in srgb, var(--accent) 18%, transparent);
  }
</style>
