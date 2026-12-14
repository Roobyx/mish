import type { ScanState } from "@mish/api-types";

import { t } from "./i18n/state.svelte.js";
import type { IconName } from "./icons.js";

export interface StateMeta {
  label: string;
  tone: "ok" | "info" | "warn" | "err" | "muted";
  icon: IconName;
}

const META: Record<ScanState, Omit<StateMeta, "label">> = {
  queued: { tone: "muted", icon: "clock" },
  running: { tone: "info", icon: "loader" },
  completed: { tone: "ok", icon: "check-circle" },
  failed: { tone: "err", icon: "x-circle" },
  cancelled: { tone: "warn", icon: "ban" },
};

/** Tone, icon and translated label for a scan state (re-read on language change). */
export function stateMeta(state: ScanState): StateMeta {
  return { ...META[state], label: t(`scanState.${state}`) };
}
