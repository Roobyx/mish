import { getLocale, type LocaleCode, localeFromUrl, ROOT_LOCALE } from "./locales.js";
import type { Translation } from "./types.js";
import ar from "./ui/ar.js";
import bn from "./ui/bn.js";
import de from "./ui/de.js";
import en from "./ui/en.js";
import enGb from "./ui/en-gb.js";
import es from "./ui/es.js";
import fr from "./ui/fr.js";
import hi from "./ui/hi.js";
import id from "./ui/id.js";
import ja from "./ui/ja.js";
import ptBr from "./ui/pt-br.js";
import ur from "./ui/ur.js";
import zhCn from "./ui/zh-cn.js";

export * from "./locales.js";
export type { Translation } from "./types.js";

export type Dictionary = Translation<typeof en>;

/** Landing-page dictionaries by locale code. A locale missing here renders in English. */
export const dictionaries: Partial<Record<LocaleCode, Dictionary>> = {
  en,
  "en-gb": enGb,
  de,
  es,
  fr,
  "pt-br": ptBr,
  id,
  ja,
  "zh-cn": zhCn,
  hi,
  bn,
  ar,
  ur,
};

type Tree = { [key: string]: string | Tree };

// Fills any key a translation lacks with the English string, so a partial dictionary still
// renders a complete page.
function withFallback(base: Tree, override: Tree | undefined): Tree {
  if (!override) return base;
  const out: Tree = {};
  for (const [key, value] of Object.entries(base)) {
    const next = override[key];
    if (typeof value === "string") out[key] = typeof next === "string" ? next : value;
    else out[key] = withFallback(value, typeof next === "object" ? next : undefined);
  }
  return out;
}

const cache = new Map<string, Dictionary>();

/** Dictionary for a locale code, or for the locale a URL belongs to (`Astro.url`). */
export function useTranslations(localeOrUrl: string | URL): Dictionary {
  const locale = typeof localeOrUrl === "string" ? localeOrUrl : localeFromUrl(localeOrUrl);
  const code = getLocale(locale).code as LocaleCode;
  const cached = cache.get(code);
  if (cached) return cached;
  const dict =
    code === ROOT_LOCALE
      ? (en as Dictionary)
      : (withFallback(en as unknown as Tree, dictionaries[code] as unknown as Tree) as Dictionary);
  cache.set(code, dict);
  return dict;
}

/** Replaces `{token}` placeholders. Unknown tokens are left in place so they are easy to spot. */
export function format(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match,
  );
}

const escapeHtml = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/**
 * Escapes a translated template and fills `{token}` placeholders with trusted HTML, for strings
 * that wrap inline markup such as `<code>`.
 */
export function formatHtml(template: string, html: Record<string, string>): string {
  return escapeHtml(template).replace(/\{(\w+)\}/g, (match, key: string) => html[key] ?? match);
}

/** Inline code that stays left-to-right inside RTL text. */
export function inlineCode(value: string): string {
  return `<code dir="ltr">${escapeHtml(value)}</code>`;
}

/** Strings the client-side landing script needs, serialised into the page. */
export function runtimeStrings(dict: Dictionary) {
  return {
    copy: dict.copy,
    map: {
      root: dict.map.root,
      blockOpen: dict.map.blockOpen,
      blockSelect: dict.map.blockSelect,
      selected: dict.map.selected,
      opened: dict.map.opened,
      kinds: dict.map.kinds,
    },
  };
}

export type RuntimeStrings = ReturnType<typeof runtimeStrings>;
