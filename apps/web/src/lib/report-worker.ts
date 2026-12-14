import { decodeReport, MAX_REPORT_BYTES, MAX_REPORT_MB, ReportError } from "./report.js";

interface WorkerScope {
  onmessage: ((event: MessageEvent<File>) => void) | null;
  postMessage: (message: unknown) => void;
}

const scope = self as unknown as WorkerScope;

// The worker has no access to the UI locale, so failures travel as message keys
// and raw params; the main thread renders them in the active language.
scope.onmessage = async (event) => {
  const file = event.data;
  try {
    if (file.size > MAX_REPORT_BYTES) {
      throw new ReportError("report.errors.tooLarge", { max: MAX_REPORT_MB });
    }
    const report = decodeReport(await file.text());
    scope.postMessage({ ok: true, report });
  } catch (cause) {
    if (cause instanceof ReportError) {
      scope.postMessage({ ok: false, key: cause.key, params: cause.params });
      return;
    }
    scope.postMessage({
      ok: false,
      key: "report.errors.detail",
      params: { message: cause instanceof Error ? cause.message : String(cause) },
    });
  }
};
