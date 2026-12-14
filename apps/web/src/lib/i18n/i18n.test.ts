import { describe, expect, test } from "vitest";

import { matchLocale, readStoredLocale } from "./locales.js";
import { lookup, overlay, render } from "./translate.js";

describe("matchLocale", () => {
  test("prefers exact tags, then regional variants, then the bare language", () => {
    expect(matchLocale(["de-AT"])).toBe("de");
    expect(matchLocale(["pt"])).toBe("pt-BR");
    expect(matchLocale(["pt-PT"])).toBe("pt-BR");
    expect(matchLocale(["zh-Hans-SG"])).toBe("zh-CN");
    expect(matchLocale(["en-GB"])).toBe("en-GB");
    expect(matchLocale(["en-AU"])).toBe("en-GB");
    expect(matchLocale(["en-US"])).toBe("en");
    expect(matchLocale(["ur-PK"])).toBe("ur");
  });

  test("skips unsupported languages and Traditional Chinese", () => {
    expect(matchLocale(["zh-TW", "ja"])).toBe("ja");
    expect(matchLocale(["sv-SE", "fr-CA"])).toBe("fr");
    expect(matchLocale(["sv"])).toBe("en");
  });
});

describe("readStoredLocale", () => {
  const storage = (value: string | null) => ({ getItem: () => value, setItem: () => {} });

  test("a saved choice beats the browser languages", () => {
    expect(readStoredLocale(storage("ja"), ["de"])).toBe("ja");
  });

  test("an unknown saved value falls back to detection", () => {
    expect(readStoredLocale(storage("xx"), ["es-MX"])).toBe("es");
  });
});

describe("render", () => {
  test("substitutes params and formats numbers for the locale", () => {
    expect(render("en", "{count} of {total}", { count: 1200, total: "x" })).toBe("1,200 of x");
    expect(render("de", "{count} Dateien", { count: 1200 })).toBe("1.200 Dateien");
  });

  test("picks CLDR plural forms", () => {
    const files = { one: "{count} file", other: "{count} files" };
    expect(render("en", files, { count: 1 })).toBe("1 file");
    expect(render("en", files, { count: 2 })).toBe("2 files");
    const arabic = { zero: "z", one: "o", two: "t", few: "f", many: "m", other: "x" };
    expect(render("ar", arabic, { count: 0 })).toBe("z");
    expect(render("ar", arabic, { count: 2 })).toBe("t");
    expect(render("ar", arabic, { count: 5 })).toBe("f");
    expect(render("ar", arabic, { count: 11 })).toBe("m");
    expect(render("ja", { other: "{count} 件" }, { count: 1 })).toBe("1 件");
  });
});

describe("lookup and overlay", () => {
  const base = { a: { b: "color", c: "keep" } };

  test("finds nested leaves and ignores branches", () => {
    expect(lookup(base, "a.b")).toBe("color");
    expect(lookup(base, "a")).toBeUndefined();
    expect(lookup(base, "a.b.c")).toBeUndefined();
  });

  test("a group with a key named other is a branch, not a plural", () => {
    const tree = { groups: { other: "Others", images: "Images" } };
    expect(lookup(tree, "groups.other")).toBe("Others");
    expect(lookup(tree, "groups")).toBeUndefined();
  });

  test("overlays only the patched leaves", () => {
    const gb = overlay(base, { a: { b: "colour" } });
    expect(lookup(gb, "a.b")).toBe("colour");
    expect(lookup(gb, "a.c")).toBe("keep");
  });
});
