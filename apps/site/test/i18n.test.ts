import { describe, expect, test } from "bun:test";

import {
  dictionaries,
  format,
  localeFromPath,
  locales,
  localizedPath,
  stripLocale,
  useTranslations,
} from "../src/i18n/index.js";
import { sidebarLabels } from "../src/i18n/sidebar.js";
import en from "../src/i18n/ui/en.js";

type Tree = { [key: string]: unknown };

const keyPaths = (tree: Tree, prefix = ""): string[] =>
  Object.entries(tree).flatMap(([key, value]) =>
    value !== null && typeof value === "object"
      ? keyPaths(value as Tree, `${prefix}${key}.`)
      : [`${prefix}${key}`],
  );

const tokens = (value: string) => [...value.matchAll(/\{(\w+)\}/g)].map((match) => match[1]).sort();

const leaf = (tree: Tree, path: string) =>
  path.split(".").reduce<unknown>((node, key) => (node as Tree)[key], tree) as string;

const englishKeys = keyPaths(en).sort();

describe("landing dictionaries", () => {
  test("every locale has a dictionary", () => {
    for (const locale of locales) expect(dictionaries[locale.code]).toBeDefined();
  });

  for (const locale of locales) {
    const dict = dictionaries[locale.code] as unknown as Tree;

    test(`${locale.code} has exactly the English keys`, () => {
      expect(keyPaths(dict).sort()).toEqual(englishKeys);
    });

    test(`${locale.code} strings are non-empty and keep the English {tokens}`, () => {
      for (const path of englishKeys) {
        const value = leaf(dict, path);
        expect(typeof value).toBe("string");
        expect(value.trim().length).toBeGreaterThan(0);
        expect(tokens(value)).toEqual(tokens(leaf(en, path)));
      }
    });
  }

  test("sidebar labels cover every locale", () => {
    for (const locale of locales) {
      const labels = sidebarLabels[locale.code];
      expect(Object.keys(labels).sort()).toEqual(Object.keys(sidebarLabels.en).sort());
    }
  });
});

describe("locale routing", () => {
  test("reads the locale from the first path segment", () => {
    expect(localeFromPath("/")).toBe("en");
    expect(localeFromPath("/overview/")).toBe("en");
    expect(localeFromPath("/de/")).toBe("de");
    expect(localeFromPath("/pt-br/overview/")).toBe("pt-br");
    expect(localeFromPath("/en/")).toBe("en");
  });

  test("strips and adds locale prefixes", () => {
    expect(stripLocale("/zh-cn/cli/")).toBe("/cli/");
    expect(stripLocale("/ar")).toBe("/");
    expect(localizedPath("/", "en")).toBe("/");
    expect(localizedPath("/", "de")).toBe("/de/");
    expect(localizedPath("/#install", "ar")).toBe("/ar/#install");
    expect(localizedPath("/de/overview/", "fr")).toBe("/fr/overview/");
    expect(localizedPath("/ja/overview/", "en")).toBe("/overview/");
    expect(localizedPath("https://github.com/Roobyx/mish", "de")).toBe(
      "https://github.com/Roobyx/mish",
    );
    expect(localizedPath("#why", "de")).toBe("#why");
  });

  test("unknown locales fall back to English", () => {
    expect(useTranslations("xx").hero.title).toBe(en.hero.title);
  });

  test("format fills tokens and leaves unknown ones", () => {
    expect(format("Opened {path}. {count} entries.", { path: "/var", count: 3 })).toBe(
      "Opened /var. 3 entries.",
    );
    expect(format("{missing}", {})).toBe("{missing}");
  });
});
