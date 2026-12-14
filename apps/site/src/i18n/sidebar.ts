// Docs sidebar group labels per locale. Starlight translates page titles from each page's
// frontmatter, but group labels come from `astro.config.mjs`, which reads them from here.
//
// To translate: replace the English placeholder strings in a locale's block. Keys are the
// locale codes from `locales.ts`; the config converts them to Starlight's BCP-47 tags.

import { type LocaleCode, locales, ROOT_LOCALE } from "./locales.js";

export type SidebarGroup = "gettingStarted" | "usingMish" | "reference";

export const sidebarLabels: Record<LocaleCode, Record<SidebarGroup, string>> = {
  en: { gettingStarted: "Getting started", usingMish: "Using mish", reference: "Reference" },
  "en-gb": { gettingStarted: "Getting started", usingMish: "Using mish", reference: "Reference" },
  de: { gettingStarted: "Erste Schritte", usingMish: "mish verwenden", reference: "Referenz" },
  es: { gettingStarted: "Primeros pasos", usingMish: "Uso de mish", reference: "Referencia" },
  fr: { gettingStarted: "Prise en main", usingMish: "Utiliser mish", reference: "Référence" },
  "pt-br": {
    gettingStarted: "Primeiros passos",
    usingMish: "Usando o mish",
    reference: "Referência",
  },
  id: { gettingStarted: "Memulai", usingMish: "Menggunakan mish", reference: "Referensi" },
  ja: { gettingStarted: "はじめに", usingMish: "mish の使い方", reference: "リファレンス" },
  "zh-cn": { gettingStarted: "快速入门", usingMish: "使用 mish", reference: "参考" },
  hi: { gettingStarted: "शुरुआत करें", usingMish: "mish का उपयोग", reference: "संदर्भ" },
  bn: { gettingStarted: "শুরু করা", usingMish: "mish ব্যবহার", reference: "রেফারেন্স" },
  ar: { gettingStarted: "البدء", usingMish: "استخدام mish", reference: "المرجع" },
  ur: { gettingStarted: "آغاز", usingMish: "mish کا استعمال", reference: "حوالہ" },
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
