import type {
  ContainerInfo,
  ContainerOverlayContents,
  DockerStats,
  DrivesResponse,
  HealthResponse,
  HeatmapResponse,
  HierarchyNode,
  HistogramBucket,
  HostMountsResponse,
  ImageInfo,
  LocateMatch,
  NodeKind,
  NodeRecord,
  ScanProgress,
  ScanSummary,
  TilesResponse,
  VolumeInfo,
} from "@mish/api-types";
import { localizeDocsUrl } from "./docs-link.js";
import errors from "./i18n/messages/en/errors.js";
import { locale, t } from "./i18n/state.svelte.js";

const BASE = `${import.meta.env.BASE_URL}api/v1`;
const TOKEN_KEY = "mish.token";

export class ApiError extends Error {
  constructor(
    readonly status: number,
    message: string,
    /** Stable server code, e.g. `forbidden_host`. */
    readonly code?: string,
    /** Link to the docs section that explains the failure. */
    readonly docs?: string,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

async function toApiError(res: Response): Promise<ApiError> {
  let message = `HTTP ${res.status} ${res.statusText}`.trim();
  let code: string | undefined;
  let docs: string | undefined;
  try {
    const body: unknown = await res.json();
    if (body && typeof body === "object") {
      const record = body as Record<string, unknown>;
      const detail = record.message ?? record.error;
      if (typeof detail === "string" && detail.length > 0) message = detail;
      if (typeof record.error === "string") code = record.error;
      if (typeof record.docs === "string") docs = record.docs;
    }
  } catch {
    // Non-JSON error body: keep the HTTP status message.
  }
  return new ApiError(res.status, message, code, docs);
}

/** Bearer token kept for this tab only; never written to a URL. */
export function getToken(): string | null {
  try {
    return sessionStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
}

export function setToken(token: string): void {
  try {
    if (token.length > 0) sessionStorage.setItem(TOKEN_KEY, token);
    else sessionStorage.removeItem(TOKEN_KEY);
  } catch {
    // Storage can be unavailable in hardened/private contexts.
  }
}

export function clearToken(): void {
  setToken("");
}

export function isUnauthorized(error: unknown): boolean {
  return error instanceof ApiError && error.status === 401;
}

type ErrorCode = keyof typeof errors.codes;

const CORE_CODES: ReadonlySet<ErrorCode> = new Set<ErrorCode>([
  "not_found",
  "invalid_params",
  "conflict",
  "internal_error",
  "unsupported_format",
  "core_unavailable",
]);

function isKnownCode(code: string | undefined): code is ErrorCode {
  return code !== undefined && Object.hasOwn(errors.codes, code);
}

/**
 * Human-readable message from an unknown thrown value. Known server codes are
 * shown in the active language; anything else keeps the server's own text.
 */
export function errorMessage(error: unknown): string {
  if (error instanceof ApiError && isKnownCode(error.code)) {
    const message = t(`errors.codes.${error.code}`);
    // Core-backed codes are generic; the server's own text says which scan or
    // parameter was involved, so keep it as a detail rather than dropping it.
    return CORE_CODES.has(error.code) && error.message && error.message !== errors.codes[error.code]
      ? `${message} (${error.message})`
      : message;
  }
  return error instanceof Error ? error.message : String(error);
}

/** Docs link attached by the server, when there is one. */
export function errorDocs(error: unknown): string | undefined {
  if (!(error instanceof ApiError) || !error.docs) return undefined;
  return localizeDocsUrl(error.docs, locale());
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const headers = new Headers(init?.headers);
  headers.set("accept", "application/json");
  const token = getToken();
  if (token) headers.set("authorization", `Bearer ${token}`);
  const res = await fetch(`${BASE}${path}`, { ...init, headers });
  if (!res.ok) {
    throw await toApiError(res);
  }
  if (res.status === 204) {
    return undefined as unknown as T;
  }
  const text = await res.text();
  if (text.length === 0) {
    return undefined as unknown as T;
  }
  return JSON.parse(text) as T;
}

export function getHealth(): Promise<HealthResponse> {
  return request<HealthResponse>("/health");
}

export interface ServerConfig {
  dataDir: string;
  bind: string;
  roots: string[];
  dockerEnabled: boolean;
}

export function getConfig(): Promise<ServerConfig> {
  return request<ServerConfig>("/config");
}

export function getHostMounts(): Promise<HostMountsResponse> {
  return request<HostMountsResponse>("/host/mounts");
}

/** Host drives with capacity, for the dashboard cards. */
export function getDrives(): Promise<DrivesResponse> {
  return request<DrivesResponse>("/host/drives");
}

export async function listScans(): Promise<ScanSummary[]> {
  const body = await request<{ scans: ScanSummary[] }>("/scans");
  return body.scans;
}

export interface CreateScanOptions {
  incremental?: boolean;
  oneFileSystem?: boolean;
  exclusions?: string[];
}

export function createScan(roots: string[], options?: CreateScanOptions): Promise<ScanSummary> {
  const hasOptions = options && Object.keys(options).length > 0;
  return request<ScanSummary>("/scans", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(hasOptions ? { roots, options } : { roots }),
  });
}

export async function deleteScan(id: string): Promise<void> {
  await request<unknown>(`/scans/${encodeURIComponent(id)}`, { method: "DELETE" });
}

export function getScan(id: string): Promise<ScanSummary> {
  return request<ScanSummary>(`/scans/${encodeURIComponent(id)}`);
}

export function getProgress(id: string): Promise<ScanProgress> {
  return request<ScanProgress>(`/scans/${encodeURIComponent(id)}/progress`);
}

export interface TilesQuery {
  scope: number | string;
  depth?: number;
  w?: number;
  h?: number;
  color?: "ext" | "size";
}

export function getTiles(id: string, query: TilesQuery): Promise<TilesResponse> {
  const params = new URLSearchParams();
  params.set("scope", String(query.scope));
  if (query.depth !== undefined) params.set("depth", String(query.depth));
  if (query.w !== undefined) params.set("w", String(Math.round(query.w)));
  if (query.h !== undefined) params.set("h", String(Math.round(query.h)));
  if (query.color !== undefined) params.set("color", query.color);
  return request<TilesResponse>(`/scans/${encodeURIComponent(id)}/tiles?${params.toString()}`);
}

export interface ChildrenQuery {
  sort?: string;
  limit?: number;
  offset?: number;
}

export interface ChildrenResponse {
  parent: NodeRecord;
  total: number;
  offset: number;
  items: NodeRecord[];
}

export function getChildren(
  id: string,
  nodeId: number,
  query?: ChildrenQuery,
): Promise<ChildrenResponse> {
  const params = new URLSearchParams();
  if (query?.sort !== undefined) params.set("sort", query.sort);
  if (query?.limit !== undefined) params.set("limit", String(query.limit));
  if (query?.offset !== undefined) params.set("offset", String(query.offset));
  const qs = params.toString();
  const suffix = qs.length > 0 ? `?${qs}` : "";
  return request<ChildrenResponse>(`/scans/${encodeURIComponent(id)}/children/${nodeId}${suffix}`);
}

export interface TopQuery {
  n?: number;
  scope?: number | string;
  kind?: NodeKind;
  metric?: "alloc" | "apparent";
}

export async function getTop(id: string, query?: TopQuery): Promise<NodeRecord[]> {
  const params = new URLSearchParams();
  if (query?.n !== undefined) params.set("n", String(query.n));
  if (query?.scope !== undefined) params.set("scope", String(query.scope));
  if (query?.kind !== undefined) params.set("kind", query.kind);
  if (query?.metric !== undefined) params.set("metric", query.metric);
  const qs = params.toString();
  const suffix = qs.length > 0 ? `?${qs}` : "";
  const body = await request<{ items: NodeRecord[] }>(
    `/scans/${encodeURIComponent(id)}/top${suffix}`,
  );
  return body.items;
}

export interface ExtensionStat {
  ext: string;
  count: number;
  size: number;
}

export async function getExtensions(id: string): Promise<ExtensionStat[]> {
  const body = await request<{ items: ExtensionStat[] }>(
    `/scans/${encodeURIComponent(id)}/extensions`,
  );
  return body.items;
}

export function getHeatmap(id: string, scope: number): Promise<HeatmapResponse> {
  return request<HeatmapResponse>(`/scans/${encodeURIComponent(id)}/heatmap?scope=${scope}`);
}

export type HistogramDim = "ext" | "age" | "owner" | "size";

export interface HistogramResponse {
  dim: string;
  items: HistogramBucket[];
}

export function getHistogram(
  id: string,
  dim: HistogramDim,
  scope: number | string = 0,
): Promise<HistogramResponse> {
  const params = new URLSearchParams();
  params.set("dim", dim);
  params.set("scope", String(scope));
  return request<HistogramResponse>(
    `/scans/${encodeURIComponent(id)}/histogram?${params.toString()}`,
  );
}

export interface TreeResponse {
  scope: number;
  depth: number;
  root: HierarchyNode;
}

export function getTree(
  id: string,
  scope: number | string,
  depth = 3,
  limit = 2000,
): Promise<TreeResponse> {
  const params = new URLSearchParams();
  params.set("scope", String(scope));
  params.set("depth", String(depth));
  params.set("limit", String(limit));
  return request<TreeResponse>(`/scans/${encodeURIComponent(id)}/tree?${params.toString()}`);
}

export interface SearchQuery {
  scope?: number | string;
  q?: string;
  ext?: string;
  kind?: NodeKind;
  size_min?: number;
  size_max?: number;
  limit?: number;
}

export async function searchNodes(id: string, params: SearchQuery): Promise<NodeRecord[]> {
  const query = new URLSearchParams();
  if (params.scope !== undefined) query.set("scope", String(params.scope));
  if (params.q !== undefined && params.q.length > 0) query.set("q", params.q);
  if (params.ext !== undefined && params.ext.length > 0) query.set("ext", params.ext);
  if (params.kind !== undefined) query.set("kind", params.kind);
  if (params.size_min !== undefined) query.set("size_min", String(params.size_min));
  if (params.size_max !== undefined) query.set("size_max", String(params.size_max));
  if (params.limit !== undefined) query.set("limit", String(params.limit));
  const body = await request<{ items: NodeRecord[] }>(
    `/scans/${encodeURIComponent(id)}/search?${query.toString()}`,
  );
  return body.items;
}

/**
 * Download an export with the bearer token. A plain link cannot carry the
 * Authorization header, so fetch the body and hand it to the browser as a blob.
 */
export async function downloadExport(
  id: string,
  format: "csv" | "json" = "csv",
  scope: number | string = 0,
): Promise<void> {
  const headers = new Headers({
    accept: format === "csv" ? "text/csv" : "application/json",
  });
  const token = getToken();
  if (token) headers.set("authorization", `Bearer ${token}`);
  const params = new URLSearchParams();
  params.set("format", format);
  params.set("scope", String(scope));
  const res = await fetch(`${BASE}/scans/${encodeURIComponent(id)}/export?${params}`, {
    headers,
  });
  if (!res.ok) {
    throw await toApiError(res);
  }
  const blob = await res.blob();
  const url = URL.createObjectURL(blob);
  try {
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `mish-${id.replace(/[^A-Za-z0-9_-]/g, "").slice(0, 64) || "export"}.${format}`;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
  } finally {
    URL.revokeObjectURL(url);
  }
}

export function exportUrl(
  id: string,
  format: "csv" | "json" = "csv",
  scope: number | string = 0,
): string {
  const params = new URLSearchParams();
  params.set("format", format);
  params.set("scope", String(scope));
  return `${BASE}/scans/${encodeURIComponent(id)}/export?${params.toString()}`;
}

export interface DupGroup {
  key: string;
  count: number;
  size: number;
  wasted: number;
  items: NodeRecord[];
}

export interface DuplicatesQuery {
  scope?: number;
  mode?: string;
  limit?: number;
}

export interface DuplicatesResponse {
  mode: string;
  groups: DupGroup[];
}

export function getDuplicates(id: string, opts?: DuplicatesQuery): Promise<DuplicatesResponse> {
  const params = new URLSearchParams();
  if (opts?.scope !== undefined) params.set("scope", String(opts.scope));
  if (opts?.mode !== undefined) params.set("mode", opts.mode);
  if (opts?.limit !== undefined) params.set("limit", String(opts.limit));
  const qs = params.toString();
  const suffix = qs.length > 0 ? `?${qs}` : "";
  return request<DuplicatesResponse>(`/scans/${encodeURIComponent(id)}/duplicates${suffix}`);
}

export interface DiffEntry {
  path: string;
  before: number;
  after: number;
  delta: number;
  kind: string;
}

export interface DiffTotals {
  before: number;
  after: number;
  delta: number;
  added: number;
  removed: number;
}

export interface DiffResult {
  a: string;
  b: string;
  grown: DiffEntry[];
  shrunk: DiffEntry[];
  added: DiffEntry[];
  removed: DiffEntry[];
  totals: DiffTotals;
}

export function getDiff(id: string, otherId: string): Promise<DiffResult> {
  return request<DiffResult>(
    `/scans/${encodeURIComponent(id)}/diff/${encodeURIComponent(otherId)}`,
  );
}

export interface GcResult {
  removed: string[];
}

export function runGc(keep: number): Promise<GcResult> {
  return request<GcResult>("/gc", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ keep }),
  });
}

export async function getDockerContainers(scanId?: string): Promise<ContainerInfo[]> {
  const suffix = scanId === undefined ? "" : `?scan=${encodeURIComponent(scanId)}`;
  const body = await request<{ containers: ContainerInfo[] }>(`/docker/containers${suffix}`);
  return body.containers;
}

export async function getDockerImages(): Promise<ImageInfo[]> {
  const body = await request<{ images: ImageInfo[] }>("/docker/images");
  return body.images;
}

export async function getDockerVolumes(): Promise<VolumeInfo[]> {
  const body = await request<{ volumes: VolumeInfo[] }>("/docker/volumes");
  return body.volumes;
}

export async function getDockerLocate(query: string): Promise<LocateMatch[]> {
  const body = await request<{ matches: LocateMatch[] }>(
    `/docker/locate?q=${encodeURIComponent(query)}`,
  );
  return body.matches;
}

export async function getDockerStats(): Promise<DockerStats[]> {
  const body = await request<{ containers: DockerStats[] }>("/docker/stats");
  return body.containers;
}

/** Indexed contents of a container's overlay layer. */
export function getDockerOverlayContents(
  scanId: string,
  containerId: string,
  layer: "upper" | "lower" | "merged" | "",
): Promise<ContainerOverlayContents> {
  const params = new URLSearchParams();
  params.set("scan", scanId);
  params.set("container", containerId);
  if (layer.length > 0) params.set("layer", layer);
  return request<ContainerOverlayContents>(`/docker/overlay-contents?${params.toString()}`);
}

export interface Schedule {
  id: string;
  roots: string[];
  cron: string;
  enabled: boolean;
  lastRunMs?: number;
  nextRunMs?: number;
  lastScanId?: string;
}

export async function getSchedules(): Promise<Schedule[]> {
  const body = await request<{ schedules: Schedule[] }>("/schedules");
  return body.schedules;
}

export interface CreateScheduleInput {
  roots: string[];
  cron: string;
  enabled?: boolean;
}

export function createSchedule(input: CreateScheduleInput): Promise<Schedule> {
  return request<Schedule>("/schedules", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(input),
  });
}

export async function deleteSchedule(id: string): Promise<void> {
  await request<void>(`/schedules/${encodeURIComponent(id)}`, { method: "DELETE" });
}
