// Docs sidebar group labels per locale. Starlight translates page titles from each page's
// frontmatter, but group labels come from `astro.config.mjs`, which reads them from here.
//
// To translate: replace the English placeholder strings in a locale's block. Keys are the
// locale codes from `locales.ts`; the config converts them to Starlight's BCP-47 tags.

import { type LocaleCode, locales, ROOT_LOCALE } from "./locales.js";

export type SidebarGroup = "gettingStarted" | "usingMish" | "reference";

export const sidebarLabels: Record<LocaleCode, Record<SidebarGroup, string>> = {
  en: { gettingStarted: "Getting started", usingMish: "Using mish", reference: "Reference" },
  // TODO(translate): the blocks below are English placeholders.
  "en-gb": { gettingStarted: "Getting started", usingMish: "Using mish", reference: "Reference" },
  de: { gettingStarted: "Getting started", usingMish: "Using mish", reference: "Reference" },
  es: { gettingStarted: "Getting started", usingMish: "Using mish", reference: "Reference" },
  fr: { gettingStarted: "Getting started", usingMish: "Using mish", reference: "Reference" },
  "pt-br": { gettingStarted: "Getting started", usingMish: "Using mish", reference: "Reference" },
  id: { gettingStarted: "Getting started", usingMish: "Using mish", reference: "Reference" },
  ja: { gettingStarted: "Getting started", usingMish: "Using mish", reference: "Reference" },
  "zh-cn": { gettingStarted: "Getting started", usingMish: "Using mish", reference: "Reference" },
  hi: { gettingStarted: "Getting started", usingMish: "Using mish", reference: "Reference" },
  bn: { gettingStarted: "Getting started", usingMish: "Using mish", reference: "Reference" },
  ar: { gettingStarted: "Getting started", usingMish: "Using mish", reference: "Reference" },
  ur: { gettingStarted: "Getting started", usingMish: "Using mish", reference: "Reference" },
};

/** Starlight sidebar group: English label plus `translations` keyed by BCP-47 tag. */
export function sidebarGroup(group: SidebarGroup, items: string[]) {
  const translations: Record<string, string> = {};
  for (const locale of locales) {
    if (locale.code === ROOT_LOCALE) continue;
    translations[locale.lang] = sidebarLabels[locale.code][group];
  }
  return { label: sidebarLabels[ROOT_LOCALE][group], translations, items };
}
