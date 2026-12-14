import { locale, t } from "./i18n/state.svelte.js";

const UNITS = ["B", "KB", "MB", "GB", "TB", "PB"] as const;

const numberFormats = new Map<string, Intl.NumberFormat>();

function numberFormat(options: Intl.NumberFormatOptions): Intl.NumberFormat {
  const id = locale();
  const key = `${id}|${JSON.stringify(options)}`;
  let format = numberFormats.get(key);
  if (!format) {
    format = new Intl.NumberFormat(id, options);
    numberFormats.set(key, format);
  }
  return format;
}

/** Integer or decimal in the active locale's digits and grouping, e.g. `12,345`. */
export function formatNumber(value: number): string {
  return numberFormat({}).format(value);
}

/** Format a byte count using binary (1024-based) units. Unit symbols stay Latin. */
export function formatBytes(bytes: number, decimals = 1): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return `${formatNumber(0)} B`;
  let value = bytes;
  let unit = 0;
  while (value >= 1024 && unit < UNITS.length - 1) {
    value /= 1024;
    unit += 1;
  }
  const suffix = UNITS[unit] ?? "B";
  const digits = unit === 0 ? 0 : decimals;
  const number = numberFormat({ minimumFractionDigits: digits, maximumFractionDigits: digits });
  return `${number.format(value)} ${suffix}`;
}

/** Compact counter in the active locale, e.g. `4.1M`, `410万`; exact below a thousand. */
export function formatCount(count: number): string {
  if (!Number.isFinite(count) || count <= 0) return formatNumber(0);
  if (count < 1000) return formatNumber(Math.round(count));
  return numberFormat({ notation: "compact", maximumFractionDigits: 1 }).format(count);
}

/** Percentage of `part` within `whole`, clamped to [0, 100]. */
export function percent(part: number, whole: number): number {
  if (whole <= 0) return 0;
  return Math.min(100, Math.max(0, (part / whole) * 100));
}

/** Locale-formatted percentage from a 0–100 value, e.g. `42.5%`, `42,5 %`. */
export function formatPercent(value: number, decimals = 1): string {
  return numberFormat({
    style: "percent",
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value / 100);
}

const relativeFormats = new Map<string, Intl.RelativeTimeFormat>();

function relativeFormat(): Intl.RelativeTimeFormat {
  const id = locale();
  let format = relativeFormats.get(id);
  if (!format) {
    format = new Intl.RelativeTimeFormat(id, { style: "narrow" });
    relativeFormats.set(id, format);
  }
  return format;
}

/** Human age of a timestamp, e.g. `12m ago`; `never` for a missing one. */
export function formatAgo(ms: number, now = Date.now()): string {
  if (!Number.isFinite(ms) || ms <= 0) return t("common.never");
  const deltaS = Math.max(0, Math.floor((now - ms) / 1000));
  if (deltaS < 60) return t("common.justNow");
  const minutes = Math.floor(deltaS / 60);
  if (minutes < 60) return relativeFormat().format(-minutes, "minute");
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return relativeFormat().format(-hours, "hour");
  return relativeFormat().format(-Math.floor(hours / 24), "day");
}

/** Date and time in the active locale. */
export function formatDateTime(ms: number): string {
  return new Date(ms).toLocaleString(locale());
}

/** Calendar date in the active locale. */
export function formatDate(ms: number): string {
  return new Date(ms).toLocaleDateString(locale());
}
