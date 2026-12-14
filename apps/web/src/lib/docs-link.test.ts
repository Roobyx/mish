import { describe, expect, test } from "vitest";

import { localizeDocsUrl } from "./docs-link.js";

describe("localizeDocsUrl", () => {
  test("prefixes the locale on a docs-site link", () => {
    expect(localizeDocsUrl("https://mish.example/errors/#forbidden_host", "de")).toBe(
      "https://mish.example/de/errors/#forbidden_host",
    );
    expect(localizeDocsUrl("https://h/docs/errors/#x", "pt-BR")).toBe(
      "https://h/docs/pt-br/errors/#x",
    );
  });

  test("moves a GitHub source link into the locale folder", () => {
    const url =
      "https://github.com/o/r/blob/main/apps/site/src/content/docs/errors.md#rate_limited";
    expect(localizeDocsUrl(url, "zh-CN")).toBe(
      "https://github.com/o/r/blob/main/apps/site/src/content/docs/zh-cn/errors.md#rate_limited",
    );
  });

  test("leaves English and unknown shapes alone", () => {
    expect(localizeDocsUrl("https://mish.example/errors/#x", "en")).toBe(
      "https://mish.example/errors/#x",
    );
    expect(localizeDocsUrl("https://elsewhere.example/help", "ja")).toBe(
      "https://elsewhere.example/help",
    );
  });
});
