import { t } from "./i18n/state.svelte.js";

type AgeBucket = "lt1d" | "lt7d" | "lt30d" | "lt90d" | "lt1y" | "lt3y" | "gt3y";

/** Age bucket labels the server emits, mapped to message keys. */
const AGE_BUCKETS: Record<string, AgeBucket> = {
  "<1d": "lt1d",
  "<7d": "lt7d",
  "<30d": "lt30d",
  "<90d": "lt90d",
  "<1y": "lt1y",
  "<3y": "lt3y",
  ">3y": "gt3y",
};

/**
 * Display text for a server bucket label. Known age buckets and the "(none)"
 * extension are translated; everything else (size ranges, extensions, owners)
 * is shown as the server sent it.
 */
export function bucketLabel(label: string): string {
  const age = AGE_BUCKETS[label];
  if (age) return t(`charts.buckets.age.${age}`);
  if (label === "(none)") return t("charts.buckets.noExtension");
  return label;
}
