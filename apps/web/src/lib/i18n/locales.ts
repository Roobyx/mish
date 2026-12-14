export const LOCALE_STORAGE_KEY = "mish.locale";

export type LocaleId =
  | "en"
  | "en-GB"
  | "de"
  | "es"
  | "fr"
  | "pt-BR"
  | "id"
  | "ja"
  | "zh-CN"
  | "hi"
  | "bn"
  | "ar"
  | "ur";

export interface Locale {
  id: LocaleId;
  /** Endonym shown in the language picker. */
  name: string;
  /** English name, shown beside the endonym. */
  english: string;
  dir: "ltr" | "rtl";
}

export const DEFAULT_LOCALE: LocaleId = "en";

export const LOCALES: readonly Locale[] = [
  { id: "en", name: "English (US)", english: "English (US)", dir: "ltr" },
  { id: "en-GB", name: "English (UK)", english: "English (UK)", dir: "ltr" },
  { id: "de", name: "Deutsch", english: "German", dir: "ltr" },
  { id: "es", name: "Español", english: "Spanish", dir: "ltr" },
  { id: "fr", name: "Français", english: "French", dir: "ltr" },
  { id: "pt-BR", name: "Português (Brasil)", english: "Portuguese", dir: "ltr" },
  { id: "id", name: "Bahasa Indonesia", english: "Indonesian", dir: "ltr" },
  { id: "ja", name: "日本語", english: "Japanese", dir: "ltr" },
  { id: "zh-CN", name: "简体中文", english: "Chinese (Simplified)", dir: "ltr" },
  { id: "hi", name: "हिन्दी", english: "Hindi", dir: "ltr" },
  { id: "bn", name: "বাংলা", english: "Bengali", dir: "ltr" },
  { id: "ar", name: "العربية", english: "Arabic", dir: "rtl" },
  { id: "ur", name: "اردو", english: "Urdu", dir: "rtl" },
];

export function isLocaleId(value: unknown): value is LocaleId {
  return typeof value === "string" && LOCALES.some((locale) => locale.id === value);
}

export function localeById(id: LocaleId): Locale {
  return LOCALES.find((locale) => locale.id === id) ?? (LOCALES[0] as Locale);
}

/**
 * Best supported locale for a browser language list: an exact tag wins, then a
 * regional variant we ship (`pt` → `pt-BR`, `zh-Hans-SG` → `zh-CN`), then the bare
 * language (`de-AT` → `de`).
 */
export function matchLocale(preferred: readonly string[]): LocaleId {
  for (const raw of preferred) {
    const tag = raw.trim();
    if (!tag) continue;
    const exact = LOCALES.find((locale) => locale.id.toLowerCase() === tag.toLowerCase());
    if (exact) return exact.id;
    const lower = tag.toLowerCase();
    const language = lower.split("-")[0] ?? "";
    if (language === "zh") {
      // Only Simplified ships; Traditional readers get English rather than the wrong script.
      if (/-(hant|tw|hk|mo)\b/.test(lower)) continue;
      return "zh-CN";
    }
    if (language === "en") {
      return /-(gb|uk|ie|au|nz|za|in)\b/.test(lower) ? "en-GB" : "en";
    }
    if (language === "pt") return "pt-BR";
    if (isLocaleId(language)) return language;
  }
  return DEFAULT_LOCALE;
}

export interface LocaleStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

function browserStorage(): LocaleStorage | null {
  try {
    return typeof localStorage === "undefined" ? null : localStorage;
  } catch {
    return null;
  }
}

function browserLanguages(): readonly string[] {
  if (typeof navigator === "undefined") return [];
  return navigator.languages?.length ? navigator.languages : [navigator.language];
}

/** The saved locale, else the best match for the browser's languages. */
export function readStoredLocale(
  storage: LocaleStorage | null = browserStorage(),
  languages: readonly string[] = browserLanguages(),
): LocaleId {
  try {
    const raw = storage?.getItem(LOCALE_STORAGE_KEY);
    if (isLocaleId(raw)) return raw;
  } catch {
    // Unreadable storage: fall through to detection.
  }
  return matchLocale(languages);
}

/** Persist a locale choice; storage failures (private mode, quota) are ignored. */
export function storeLocale(id: LocaleId, storage: LocaleStorage | null = browserStorage()): void {
  try {
    storage?.setItem(LOCALE_STORAGE_KEY, id);
  } catch {
    // Ignore.
  }
}
