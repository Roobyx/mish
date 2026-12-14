// Locales for the landing page and the Starlight docs. English is the root locale and keeps the
// unprefixed URLs; every other locale lives under `/<segment>/`. `astro.config.mjs` builds the
// Starlight and sitemap locale maps from this list, so add a locale here and nowhere else.

export type TextDirection = "ltr" | "rtl";

export interface Locale {
  /** URL segment, also the key used for dictionaries. `"en"` is the root and has no segment. */
  code: string;
  /** BCP-47 tag for `<html lang>`, hreflang and Starlight. */
  lang: string;
  /** Endonym shown in the language switcher and Starlight's language picker. */
  label: string;
  dir: TextDirection;
  /** Open Graph locale (`ll_CC`). */
  ogLocale: string;
}

export const ROOT_LOCALE = "en";

export const locales = [
  { code: "en", lang: "en", label: "English", dir: "ltr", ogLocale: "en_US" },
  { code: "en-gb", lang: "en-GB", label: "English (UK)", dir: "ltr", ogLocale: "en_GB" },
  { code: "de", lang: "de", label: "Deutsch", dir: "ltr", ogLocale: "de_DE" },
  { code: "es", lang: "es", label: "Español", dir: "ltr", ogLocale: "es_ES" },
  { code: "fr", lang: "fr", label: "Français", dir: "ltr", ogLocale: "fr_FR" },
  { code: "pt-br", lang: "pt-BR", label: "Português (Brasil)", dir: "ltr", ogLocale: "pt_BR" },
  { code: "id", lang: "id", label: "Bahasa Indonesia", dir: "ltr", ogLocale: "id_ID" },
  { code: "ja", lang: "ja", label: "日本語", dir: "ltr", ogLocale: "ja_JP" },
  { code: "zh-cn", lang: "zh-CN", label: "简体中文", dir: "ltr", ogLocale: "zh_CN" },
  { code: "hi", lang: "hi", label: "हिन्दी", dir: "ltr", ogLocale: "hi_IN" },
  { code: "bn", lang: "bn", label: "বাংলা", dir: "ltr", ogLocale: "bn_BD" },
  { code: "ar", lang: "ar", label: "العربية", dir: "rtl", ogLocale: "ar_AR" },
  { code: "ur", lang: "ur", label: "اردو", dir: "rtl", ogLocale: "ur_PK" },
] as const satisfies readonly Locale[];

export type LocaleCode = (typeof locales)[number]["code"];

export const localeCodes = locales.map((locale) => locale.code) as LocaleCode[];

/** Every locale except the unprefixed English root. */
export const prefixedLocales = locales.filter((locale) => locale.code !== ROOT_LOCALE);

const byCode = new Map<string, Locale>(locales.map((locale) => [locale.code, locale]));

export function isLocaleCode(value: string): value is LocaleCode {
  return byCode.has(value);
}

export function getLocale(code: string | undefined): Locale {
  return byCode.get(code ?? ROOT_LOCALE) ?? (byCode.get(ROOT_LOCALE) as Locale);
}

/** First path segment if it names a prefixed locale, otherwise the root locale. */
export function localeFromPath(pathname: string): LocaleCode {
  const segment = pathname.split("/").find(Boolean)?.toLowerCase() ?? "";
  if (segment !== ROOT_LOCALE && isLocaleCode(segment)) return segment;
  return ROOT_LOCALE;
}

export function localeFromUrl(url: URL | string): LocaleCode {
  const pathname = typeof url === "string" ? new URL(url, "http://x").pathname : url.pathname;
  return localeFromPath(pathname);
}

/** Removes a leading locale segment: `/de/overview/` -> `/overview/`. */
export function stripLocale(pathname: string): string {
  const locale = localeFromPath(pathname);
  if (locale === ROOT_LOCALE) return pathname || "/";
  const rest = pathname.replace(new RegExp(`^/${locale}(?=/|$)`, "i"), "");
  return rest.startsWith("/") ? rest : `/${rest}`;
}

/**
 * Prefixes a site path with the locale segment. Absolute URLs, hash-only and other non-path
 * hrefs pass through untouched, so it is safe to call on any link.
 */
export function localizedPath(path: string, locale: string): string {
  if (!path.startsWith("/") || path.startsWith("//")) return path;
  const code = getLocale(locale).code;
  const bare = stripLocale(path);
  if (code === ROOT_LOCALE) return bare;
  return bare === "/" ? `/${code}/` : `/${code}${bare}`;
}
