import type { LocaleId } from "./i18n/locales.js";

/**
 * Point a server-supplied docs link at the same page in the reader's language.
 * Handles both shapes the server emits: a docs site (`…/errors/#code`, locales live
 * under `/<code>/`) and the GitHub source (`…/content/docs/errors.md#code`, locales
 * live in `docs/<code>/`). English, and anything unrecognised, is returned unchanged.
 */
export function localizeDocsUrl(url: string, locale: LocaleId): string {
  if (locale === "en") return url;
  const code = locale.toLowerCase();
  if (/\/docs\/errors\.md(#|$)/.test(url)) {
    return url.replace(/\/docs\/errors\.md/, `/docs/${code}/errors.md`);
  }
  if (/\/errors\/(#|$)/.test(url)) {
    return url.replace(/\/errors\/(?=#|$)/, `/${code}/errors/`);
  }
  return url;
}
