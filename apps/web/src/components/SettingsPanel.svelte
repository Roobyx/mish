<script lang="ts">
  import type { DriveInfo, HealthResponse, ScanSummary } from "@mish/api-types";

  import { deleteScan, downloadExport, errorDocs, errorMessage, runGc } from "../lib/api.js";
  import { formatAgo, formatBytes, formatDateTime } from "../lib/format.js";
  import { LOCALES, type LocaleId } from "../lib/i18n/locales.js";
  import { locale, setLocale, t } from "../lib/i18n/state.svelte.js";
  import { scanRootLabel } from "../lib/mounts.js";
  import { stateMeta } from "../lib/scan-state.js";
  import { LAYOUTS, type LayoutId } from "../lib/shell-layout.js";
  import type { ThemeId } from "../lib/theme.js";

  import Icon from "./Icon.svelte";
  import Modal from "./Modal.svelte";
  import ThemeGrid from "./ThemeGrid.svelte";

  interface Props {
    scans: ScanSummary[];
    selectedId: string | null;
    drives: DriveInfo[];
    health: HealthResponse | null;
    healthError: unknown;
    theme: ThemeId;
    ontheme: (id: ThemeId) => void;
    layout: LayoutId;
    onlayout: (id: LayoutId) => void;
    onopen: (scanId: string) => void | Promise<void>;
    onchanged: () => Promise<void>;
  }

  let {
    scans,
    selectedId,
    drives,
    health,
    healthError,
    theme,
    ontheme,
    layout,
    onlayout,
    onopen,
    onchanged,
  }: Props = $props();

  let checked = $state<Set<string>>(new Set());
  let busy = $state(false);
  let error = $state<unknown>(null);
  let notice = $state<string | null>(null);
  let confirm = $state<"delete" | "gc" | null>(null);

  const selectedScans = $derived(scans.filter((scan) => checked.has(scan.id)));
  const allChecked = $derived(scans.length > 0 && scans.every((scan) => checked.has(scan.id)));
  const completed = $derived(scans.filter((scan) => scan.state === "completed"));

  function timestampOf(scan: ScanSummary): number {
    return scan.finishedAtMs ?? scan.startedAtMs;
  }

  function toggle(id: string): void {
    const next = new Set(checked);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    checked = next;
  }

  function toggleAll(): void {
    checked = allChecked ? new Set<string>() : new Set(scans.map((scan) => scan.id));
  }

  async function exportScan(scan: ScanSummary): Promise<void> {
    error = null;
    try {
      await downloadExport(scan.id, "csv");
      notice = t("settings.manage.exported", { root: scanRootLabel(scan, drives) });
    } catch (cause) {
      error = cause;
    }
  }

  async function exportSelected(): Promise<void> {
    const scan = selectedScans[0];
    if (!scan || scan.state !== "completed") return;
    await exportScan(scan);
  }

  async function removeSelected(): Promise<void> {
    if (busy) return;
    const targets = [...selectedScans];
    if (targets.length === 0) return;
    busy = true;
    error = null;
    notice = null;
    try {
      for (const scan of targets) await deleteScan(scan.id);
      checked = new Set<string>();
      await onchanged();
      notice = t("settings.manage.deleted", { count: targets.length });
    } catch (cause) {
      error = cause;
    } finally {
      busy = false;
      confirm = null;
    }
  }

  async function collectGarbage(): Promise<void> {
    if (busy) return;
    busy = true;
    error = null;
    notice = null;
    try {
      const result = await runGc(3);
      checked = new Set<string>();
      await onchanged();
      notice = t("settings.manage.gcRemoved", { count: result.removed.length });
    } catch (cause) {
      error = cause;
    } finally {
      busy = false;
      confirm = null;
    }
  }

  function formatDate(scan: ScanSummary): string {
    return formatDateTime(timestampOf(scan));
  }

  function formatUptime(seconds: number): string {
    if (!Number.isFinite(seconds) || seconds <= 0) return "—";
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return t("settings.uptime.minutes", { m: minutes });
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return t("settings.uptime.hoursMinutes", { h: hours, m: minutes % 60 });
    return t("settings.uptime.daysHours", { d: Math.floor(hours / 24), h: hours % 24 });
  }
</script>

<div class="settings">
  <div class="settings-head">
    <p>{t("settings.intro")}</p>
  </div>

  <section class="panel">
    <div class="panel-head">
      <div class="title">
        <Icon name="plug" size={15} />
        <h2>{t("settings.runtime.title")}</h2>
      </div>
      <span class="muted">{t("settings.runtime.status")}</span>
    </div>
    <div class="connection-grid">
      <article
        class="status-card"
        class:ok={Boolean(health && !healthError)}
        class:err={Boolean(healthError)}
      >
        <div class="status-head">
          <Icon name="plug" size={16} />
          <span>{t("settings.runtime.apiServer")}</span>
          <span
            class="badge"
            class:ok={Boolean(health && !healthError)}
            class:err={Boolean(healthError)}
          >
            {#if healthError}
              {t("settings.runtime.unreachable")}
            {:else if health}
              {health.status}
            {:else}
              {t("settings.runtime.connecting")}
            {/if}
          </span>
        </div>
        <p class="status-detail">
          {#if healthError}
            {errorMessage(healthError)}
            {#if errorDocs(healthError)}
              <a class="error-fix" href={errorDocs(healthError)} target="_blank" rel="noreferrer">{t("common.howToFix")}</a>
            {/if}
          {:else if health}
            {t("settings.runtime.protocolUptime", {
              protocol: String(health.protocol),
              uptime: formatUptime(health.uptimeS),
            })}
          {:else}
            {t("settings.runtime.waitingHealth")}
          {/if}
        </p>
      </article>

      <article
        class="status-card"
        class:ok={Boolean(health?.core.connected)}
        class:muted={!health?.core.connected}
      >
        <div class="status-head">
          <Icon name="server" size={16} />
          <span>{t("settings.runtime.scanCore")}</span>
          <span
            class="badge"
            class:ok={Boolean(health?.core.connected)}
            class:muted={!health?.core.connected}
          >
            {#if health}
              {health.core.connected ? t("settings.runtime.connected") : t("settings.runtime.idle")}
            {:else}
              {t("settings.runtime.unknown")}
            {/if}
          </span>
        </div>
        <p class="status-detail">
          {#if health}
            {health.core.version ? `v${health.core.version} · ` : ""}{health.core.socket}
          {:else}
            {t("settings.runtime.noHealth")}
          {/if}
        </p>
      </article>

      <article class="status-card">
        <div class="status-head">
          <Icon name="shield" size={16} />
          <span>{t("settings.runtime.access")}</span>
          <span class="badge muted">{t("settings.runtime.readOnly")}</span>
        </div>
        <p class="status-detail">{t("settings.runtime.privacy")}</p>
      </article>
    </div>
  </section>

  <section class="panel">
    <div class="panel-head">
      <div class="title">
        <Icon name="palette" size={15} />
        <h2>{t("settings.appearance.title")}</h2>
      </div>
      <span class="muted">{t("settings.appearance.storedHere")}</span>
    </div>
    <ThemeGrid {theme} onselect={ontheme} />
    <div class="layout-picker">
      <span class="layout-label">{t("appearance.layout")}</span>
      <div class="layout-options" role="group" aria-label={t("appearance.layout")}>
        {#each LAYOUTS as entry (entry.id)}
          <button
            type="button"
            class="layout-choice"
            class:active={entry.id === layout}
            aria-pressed={entry.id === layout}
            onclick={() => onlayout(entry.id)}
          >
            <span class="layout-icon">
              <Icon name={entry.id === "floating" ? "layers" : "grid"} size={14} />
            </span>
            <span class="layout-choice-main">
              <span class="layout-choice-name">{t(`appearance.layouts.${entry.id}.name`)}</span>
              <span class="layout-choice-desc">{t(`appearance.layouts.${entry.id}.description`)}</span>
            </span>
            {#if entry.id === layout}
              <span class="layout-tick"><Icon name="check" size={13} /></span>
            {/if}
          </button>
        {/each}
      </div>
    </div>
    <div class="layout-picker">
      <label class="layout-label" for="settings-language">{t("common.language")}</label>
      <div class="language-row">
        <select
          id="settings-language"
          class="language-select"
          value={locale()}
          onchange={(event) => void setLocale(event.currentTarget.value as LocaleId)}
        >
          {#each LOCALES as entry (entry.id)}
            <option value={entry.id} lang={entry.id} dir={entry.dir}>
              {entry.name === entry.english ? entry.name : `${entry.name} — ${entry.english}`}
            </option>
          {/each}
        </select>
        <span class="muted">{t("settings.language.hint")}</span>
      </div>
    </div>
  </section>

  <section class="panel">
    <div class="panel-head">
      <div class="title">
        <Icon name="hard-drive" size={15} />
        <h2>{t("settings.manage.title")}</h2>
      </div>
      <span class="muted">{t("common.snapshots", { count: scans.length })}</span>
    </div>

    <div class="manage">
      <div class="toolbar">
        <label class="check-all">
          <input
            type="checkbox"
            checked={allChecked}
            disabled={scans.length === 0 || busy}
            onchange={toggleAll}
          />
          <span>{t("settings.manage.selectAll")}</span>
        </label>
        <span class="selected-count">
          {t("common.selected", { count: selectedScans.length })}
        </span>
        <span class="spacer"></span>
        <button
          type="button"
          class="action"
          disabled={selectedScans.length !== 1 || selectedScans[0]?.state !== "completed" || busy}
          title={t("settings.manage.exportCsvHint")}
          onclick={exportSelected}
        >
          <Icon name="download" size={13} />
          {t("settings.manage.exportCsv")}
        </button>
        <button
          type="button"
          class="action danger"
          disabled={selectedScans.length === 0 || busy}
          onclick={() => (confirm = "delete")}
        >
          <Icon name="trash" size={13} />
          {t("common.delete")}
        </button>
        <button
          type="button"
          class="action"
          disabled={scans.length <= 3 || busy}
          title={t("settings.manage.gcHint")}
          onclick={() => (confirm = "gc")}
        >
          <Icon name="refresh" size={13} />
          {t("settings.manage.gc")}
        </button>
      </div>

      {#if notice}
        <p class="notice" role="status">{notice}</p>
      {/if}
      {#if error}
        <p class="error" role="alert">
        {errorMessage(error)}
        {#if errorDocs(error)}
          <a class="error-fix" href={errorDocs(error)} target="_blank" rel="noreferrer">{t("common.howToFix")}</a>
        {/if}
      </p>
      {/if}

      {#if scans.length === 0}
        <div class="empty">
          <Icon name="scan" size={26} />
          <p>{@html t("settings.manage.empty")}</p>
        </div>
      {:else}
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th class="pick"><span class="sr-only">{t("settings.manage.select")}</span></th>
                <th>{t("settings.manage.root")}</th>
                <th>{t("settings.manage.state")}</th>
                <th>{t("settings.manage.time")}</th>
                <th class="num">{t("settings.manage.size")}</th>
                <th class="num">{t("settings.manage.items")}</th>
                <th><span class="sr-only">{t("settings.manage.actions")}</span></th>
              </tr>
            </thead>
            <tbody>
              {#each scans as scan (scan.id)}
                {@const meta = stateMeta(scan.state)}
                <tr class:active={scan.id === selectedId}>
                  <td class="pick">
                    <input
                      type="checkbox"
                      checked={checked.has(scan.id)}
                      aria-label={t("settings.manage.selectRoot", { root: scanRootLabel(scan, drives) })}
                      onchange={() => toggle(scan.id)}
                    />
                  </td>
                  <td>
                    <span class="root">{scanRootLabel(scan, drives)}</span>
                    <span class="path" dir="ltr" title={scan.roots.join(", ")}>{scan.roots.join(", ")}</span>
                  </td>
                  <td>
                    <span class="state {meta.tone}">
                      <Icon name={meta.icon} size={11} />
                      {meta.label}
                    </span>
                  </td>
                  <td class="when" title={formatDate(scan)}>{formatAgo(timestampOf(scan))}</td>
                  <td class="num">{formatBytes(scan.bytesAlloc)}</td>
                  <td class="num">
                    {t("settings.manage.filesDirs", {
                      files: t("common.files", { count: scan.files }),
                      dirs: t("common.dirs", { count: scan.dirs }),
                    })}
                  </td>
                  <td>
                    <div class="row-actions">
                      <button
                        type="button"
                        class="action small"
                        disabled={scan.state !== "completed"}
                        onclick={() => void onopen(scan.id)}
                      >
                        {t("common.open")}
                      </button>
                      {#if scan.state === "completed"}
                        <button
                          type="button"
                          class="action small"
                          title={t("settings.manage.exportAsCsv")}
                          aria-label={t("settings.manage.exportRootAsCsv", { root: scanRootLabel(scan, drives) })}
                          onclick={() => void exportScan(scan)}
                        >
                          <Icon name="download" size={13} />
                        </button>
                      {/if}
                    </div>
                  </td>
                </tr>
              {/each}
            </tbody>
          </table>
        </div>
      {/if}

      <p class="hint">
        {t("settings.manage.hint")}
        {t("settings.manage.completedAvailable", { count: completed.length })}
      </p>
    </div>
  </section>
</div>

{#if confirm === "delete"}
  <Modal
    title={t("settings.confirmDelete.title")}
    subtitle={t("settings.confirmDelete.subtitle")}
    onclose={() => {
      if (!busy) confirm = null;
    }}
  >
    <p class="confirm-text">
      {t("settings.confirmDelete.body", { count: selectedScans.length })}
    </p>
    <div class="modal-actions">
      <button type="button" class="action" disabled={busy} onclick={() => (confirm = null)}>
        {t("common.cancel")}
      </button>
      <button type="button" class="action danger" disabled={busy} onclick={() => void removeSelected()}>
        <Icon name="trash" size={13} />
        {busy ? t("settings.confirmDelete.deleting") : t("common.delete")}
      </button>
    </div>
  </Modal>
{/if}

{#if confirm === "gc"}
  <Modal
    title={t("settings.confirmGc.title")}
    subtitle={t("settings.confirmGc.subtitle")}
    onclose={() => {
      if (!busy) confirm = null;
    }}
  >
    <p class="confirm-text">
      {t("settings.confirmGc.body")}
    </p>
    <div class="modal-actions">
      <button type="button" class="action" disabled={busy} onclick={() => (confirm = null)}>
        {t("common.cancel")}
      </button>
      <button type="button" class="action danger" disabled={busy} onclick={() => void collectGarbage()}>
        <Icon name="refresh" size={13} />
        {busy ? t("settings.confirmGc.collecting") : t("settings.confirmGc.run")}
      </button>
    </div>
  </Modal>
{/if}

<style>
  .settings {
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 1rem;
    min-width: 0;
    min-height: 0;
    padding: 1rem;
    overflow: auto;
  }

  .settings-head p {
    margin: 0;
    color: var(--muted);
    font-size: 0.78rem;
  }

  .panel {
    display: flex;
    flex: none;
    flex-direction: column;
    min-height: 0;
    overflow: hidden;
    border: 1px solid var(--border);
    border-radius: var(--radius);
    background: var(--panel);
  }

  .panel-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.75rem;
    min-height: 2.9rem;
    padding: 0.5rem 0.7rem;
    border-bottom: 1px solid var(--border);
    background: color-mix(in srgb, var(--panel) 92%, var(--panel-2));
  }

  .title {
    display: flex;
    align-items: center;
    gap: 0.45rem;
    color: var(--muted);
  }

  .title h2 {
    margin: 0;
    font-size: 0.85rem;
    letter-spacing: 0.06em;
    text-transform: uppercase;
  }

  .connection-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(16rem, 1fr));
    gap: 0.75rem;
    padding: 0.85rem;
  }

  .status-card {
    padding: 0.8rem 0.85rem;
    border: 1px solid var(--border);
    border-radius: 9px;
    background: var(--panel-2);
  }

  .status-card.ok {
    border-color: color-mix(in srgb, var(--ok) 32%, var(--border));
  }

  .status-card.err {
    border-color: color-mix(in srgb, var(--err) 40%, var(--border));
  }

  .status-head {
    display: flex;
    align-items: center;
    gap: 0.45rem;
    font-size: 0.82rem;
    font-weight: 600;
  }

  .status-head svg {
    color: var(--muted);
  }

  .badge {
    margin-inline-start: auto;
    padding: 0.12rem 0.45rem;
    border: 1px solid var(--border);
    border-radius: 999px;
    color: var(--muted);
    font-size: 0.66rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.04em;
  }

  .badge.ok {
    border-color: color-mix(in srgb, var(--ok) 38%, transparent);
    background: color-mix(in srgb, var(--ok) 14%, transparent);
    color: var(--ok);
  }

  .badge.err {
    border-color: color-mix(in srgb, var(--err) 40%, transparent);
    background: color-mix(in srgb, var(--err) 14%, transparent);
    color: var(--err);
  }

  .badge.muted {
    color: var(--muted);
  }

  .status-detail {
    margin: 0.45rem 0 0;
    overflow: hidden;
    color: var(--muted);
    font-size: 0.72rem;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .manage {
    display: flex;
    flex-direction: column;
    gap: 0.6rem;
    min-height: 0;
    padding: 0.75rem;
  }

  .toolbar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.45rem;
  }

  .check-all {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    color: var(--muted);
    font-size: 0.75rem;
  }

  .selected-count {
    color: var(--muted);
    font-size: 0.72rem;
    font-variant-numeric: tabular-nums;
  }

  .spacer {
    flex: 1;
  }

  .action {
    display: inline-flex;
    align-items: center;
    gap: 0.3rem;
    padding: 0.32rem 0.65rem;
    border: 1px solid var(--border);
    border-radius: 6px;
    background: none;
    color: var(--text);
    font: inherit;
    font-size: 0.74rem;
    text-decoration: none;
    cursor: pointer;
  }

  .action:hover:not(:disabled) {
    border-color: var(--accent);
  }

  .action:disabled {
    opacity: 0.45;
    cursor: default;
  }

  .action.danger {
    border-color: color-mix(in srgb, var(--err) 42%, transparent);
    color: var(--err);
  }

  .action.small {
    padding: 0.24rem 0.5rem;
    font-size: 0.7rem;
  }

  .notice,
  .error {
    margin: 0;
    padding: 0.45rem 0.6rem;
    border-radius: 7px;
    font-size: 0.75rem;
  }

  .notice {
    border: 1px solid color-mix(in srgb, var(--ok) 35%, transparent);
    background: color-mix(in srgb, var(--ok) 10%, transparent);
    color: var(--ok);
  }

  .error {
    border: 1px solid color-mix(in srgb, var(--err) 38%, transparent);
    background: color-mix(in srgb, var(--err) 10%, transparent);
    color: var(--err);
  }

  .table-wrap {
    overflow-x: auto;
    border: 1px solid var(--border);
    border-radius: 9px;
  }

  table {
    width: 100%;
    border-collapse: collapse;
    font-size: 0.75rem;
    white-space: nowrap;
  }

  thead th {
    padding: 0.45rem 0.6rem;
    border-bottom: 1px solid var(--border);
    background: color-mix(in srgb, var(--panel-2) 70%, transparent);
    color: var(--muted);
    font-size: 0.66rem;
    font-weight: 600;
    letter-spacing: 0.05em;
    text-align: start;
    text-transform: uppercase;
  }

  tbody td {
    padding: 0.5rem 0.6rem;
    border-bottom: 1px solid color-mix(in srgb, var(--border) 65%, transparent);
    vertical-align: middle;
  }

  tbody tr:last-child td {
    border-bottom: none;
  }

  tbody tr.active {
    background: color-mix(in srgb, var(--accent) 8%, transparent);
  }

  tbody tr:hover {
    background: color-mix(in srgb, var(--accent) 5%, transparent);
  }

  .pick {
    width: 2rem;
  }

  .root,
  .path {
    display: block;
  }

  .root {
    font-weight: 600;
  }

  .path {
    max-width: 20rem;
    overflow: hidden;
    color: var(--muted);
    font-size: 0.68rem;
    text-overflow: ellipsis;
  }

  .state {
    display: inline-flex;
    align-items: center;
    gap: 0.25rem;
    padding: 0.12rem 0.42rem;
    border: 1px solid transparent;
    border-radius: 999px;
    font-size: 0.66rem;
    font-weight: 600;
  }

  .state.ok {
    border-color: color-mix(in srgb, var(--ok) 38%, transparent);
    background: color-mix(in srgb, var(--ok) 14%, transparent);
    color: var(--ok);
  }

  .state.info {
    border-color: color-mix(in srgb, var(--accent) 42%, transparent);
    background: color-mix(in srgb, var(--accent) 15%, transparent);
    color: var(--accent);
  }

  .state.warn {
    border-color: color-mix(in srgb, var(--warn) 40%, transparent);
    background: color-mix(in srgb, var(--warn) 14%, transparent);
    color: var(--warn);
  }

  .state.err {
    border-color: color-mix(in srgb, var(--err) 40%, transparent);
    background: color-mix(in srgb, var(--err) 14%, transparent);
    color: var(--err);
  }

  .state.muted {
    border-color: var(--border);
    color: var(--muted);
  }

  .when {
    color: var(--muted);
    font-variant-numeric: tabular-nums;
  }

  .num {
    font-variant-numeric: tabular-nums;
    text-align: end;
  }

  .row-actions {
    display: flex;
    justify-content: flex-end;
    gap: 0.3rem;
  }

  td:last-child {
    text-align: end;
  }

  .empty {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.5rem;
    padding: 2rem 1rem;
    color: var(--muted);
    text-align: center;
  }

  .empty p {
    margin: 0;
    font-size: 0.8rem;
  }

  .hint {
    margin: 0;
    color: var(--muted);
    font-size: 0.7rem;
  }

  .muted {
    color: var(--muted);
  }

  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    margin: -1px;
    padding: 0;
    overflow: hidden;
    border: 0;
    clip-path: inset(50%);
    white-space: nowrap;
  }

  .confirm-text {
    margin: 0 0 1rem;
    color: var(--muted);
    font-size: 0.85rem;
    line-height: 1.5;
  }

  .modal-actions {
    display: flex;
    justify-content: flex-end;
    gap: 0.5rem;
  }

  .layout-picker {
    display: flex;
    flex-direction: column;
    gap: 0.4rem;
    padding: 0 0.85rem 0.85rem;
  }

  .layout-label {
    color: var(--subtle);
    font-size: 0.6rem;
    font-weight: 700;
    letter-spacing: 0.12em;
    text-transform: uppercase;
  }

  .language-row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.6rem;
    font-size: 0.75rem;
  }

  .language-select {
    min-width: 14rem;
    padding: 0.4rem 0.55rem;
    border: 1px solid var(--border);
    border-radius: 6px;
    background: var(--panel-2);
    color: var(--text);
    font: inherit;
    font-size: 0.8rem;
  }

  .language-select:focus-visible {
    outline: 2px solid var(--ring);
    outline-offset: 1px;
  }

  .layout-options {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(12rem, 1fr));
    gap: 0.5rem;
  }

  .layout-choice {
    display: flex;
    align-items: center;
    gap: 0.55rem;
    padding: 0.55rem 0.6rem;
    border: 1px solid var(--border);
    border-radius: 9px;
    background: var(--panel-2);
    color: var(--text);
    font: inherit;
    text-align: start;
    cursor: pointer;
  }

  .layout-choice:hover {
    border-color: var(--border-strong);
  }

  .layout-choice.active {
    border-color: color-mix(in srgb, var(--accent) 55%, transparent);
    background: color-mix(in srgb, var(--accent) 7%, var(--panel-2));
  }

  .layout-icon {
    display: inline-flex;
    flex: none;
    align-items: center;
    justify-content: center;
    color: var(--muted);
  }

  .layout-choice.active .layout-icon {
    color: var(--accent);
  }

  .layout-choice-main {
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 0.05rem;
    min-width: 0;
  }

  .layout-choice-name {
    font-size: 0.78rem;
    font-weight: 600;
  }

  .layout-choice-desc {
    color: var(--muted);
    font-size: 0.68rem;
    line-height: 1.35;
  }

  .layout-tick {
    display: inline-flex;
    flex: none;
    color: var(--accent);
  }

  @media (max-width: 760px) {
    .selected-count {
      display: none;
    }

    .toolbar {
      align-items: stretch;
    }

    .action {
      flex: 1;
      justify-content: center;
    }

    .path {
      max-width: 10rem;
    }
  }
</style>
