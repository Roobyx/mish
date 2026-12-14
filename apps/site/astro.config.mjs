import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sitemap from "@astrojs/sitemap";
import starlight from "@astrojs/starlight";
import { defineConfig } from "astro/config";
import { locales, ROOT_LOCALE } from "./src/i18n/locales.ts";
import { sidebarGroup } from "./src/i18n/sidebar.ts";

const siteUrl = process.env.SITE_URL ?? "http://localhost:3300";

// Starlight locales: English is `root` (unprefixed URLs), the rest live under `/<code>/`.
const starlightLocales = Object.fromEntries(
  locales.map((locale) => [
    locale.code === ROOT_LOCALE ? "root" : locale.code,
    {
      label: locale.label,
      lang: locale.lang,
      ...(locale.dir === "rtl" ? { dir: "rtl" } : {}),
    },
  ]),
);

// Sitemap hreflang alternates. The default locale's pages are the unprefixed ones.
const sitemapLocales = Object.fromEntries(locales.map((locale) => [locale.code, locale.lang]));

// Starlight's search close button and Expressive Code's copy button are icon-only
// and ship without an accessible name in the static HTML. Label them after the
// build so the static audit and no-JS readers get one. English pages keep the
// hand-written labels; translated pages reuse the strings Starlight already
// rendered in the page language (visible text, title, shortcut key).
const accessibleDocsButtons = {
  name: "accessible-docs-buttons",
  hooks: {
    "astro:build:done": ({ dir }) => {
      const root = fileURLToPath(dir);
      const label = (html) => {
        const lang = /<html[^>]*\slang="([^"]+)"/.exec(html)?.[1] ?? "en";
        const english = lang === "en" || lang.startsWith("en-");
        const ctrl = /<kbd[^>]*>([^<]+)<\/kbd><kbd[^>]*>K<\/kbd>/.exec(html)?.[1] ?? "Ctrl";
        return html
          .replace(
            /<button data-close-modal(?![^>]*aria-label)([^>]*)>\s*([^<]*?)\s*</g,
            (match, attrs, text) => {
              const name = english || !text ? "Close search" : text;
              return match.replace(
                "<button data-close-modal",
                `<button data-close-modal aria-label="${name}"`,
              );
            },
          )
          .replace(
            /<button title="([^"]*)"(?![^>]*aria-label)/g,
            (_, title) =>
              `<button title="${title}" aria-label="${english || !title ? "Copy code" : title}"`,
          )
          .replace(
            /(<button data-open-modal[^>]*aria-label=")([^"]*)(")/g,
            (match, start, name, end) =>
              name.endsWith(" K") ? match : `${start}${name} ${ctrl} K${end}`,
          )
          .replace(/<kbd([^>]*)>([^<]+)<\/kbd><kbd([^>]*)>K<\/kbd>/g, "<kbd$1>$2</kbd> <kbd$3>K</kbd>");
      };
      const walk = (folder) => {
        for (const entry of fs.readdirSync(folder, { withFileTypes: true })) {
          const full = path.join(folder, entry.name);
          if (entry.isDirectory()) {
            walk(full);
            continue;
          }
          if (!entry.name.endsWith(".html")) continue;
          const html = fs.readFileSync(full, "utf8");
          const next = label(html);
          if (next !== html) fs.writeFileSync(full, next);
        }
      };
      walk(root);
    },
  },
};

export default defineConfig({
  site: siteUrl,
  output: "static",
  integrations: [
    sitemap({ i18n: { defaultLocale: ROOT_LOCALE, locales: sitemapLocales } }),
    starlight({
      title: "mish",
      defaultLocale: "root",
      locales: starlightLocales,
      components: {
        Head: "./src/components/StarlightHead.astro",
      },
      logo: { src: "./src/assets/logo.svg", alt: "mish" },
      disable404Route: true,
      description:
        "Fast, headless, read-only disk-space analyzer and indexer for servers, with a browser treemap and a JSON-first CLI.",
      customCss: ["./src/styles/fonts.css", "./src/styles/custom.css", "./src/styles/i18n.css"],
      social: [
        {
          icon: "github",
          label: "GitHub",
          href: "https://github.com/Roobyx/mish",
        },
      ],
      head: [
        {
          tag: "meta",
          attrs: { property: "og:image", content: new URL("/og.png", siteUrl).href },
        },
        {
          tag: "meta",
          attrs: { property: "og:image:width", content: "1200" },
        },
        {
          tag: "meta",
          attrs: { property: "og:image:height", content: "630" },
        },
        {
          tag: "meta",
          attrs: { name: "twitter:card", content: "summary_large_image" },
        },
      ],
      sidebar: [
        sidebarGroup("gettingStarted", ["overview", "getting-started", "installation"]),
        sidebarGroup("usingMish", ["web-ui", "cli", "api", "docker", "agent-skill"]),
        sidebarGroup("reference", [
          "architecture",
          "configuration",
          "security",
          "errors",
          "troubleshooting",
        ]),
      ],
    }),
    accessibleDocsButtons,
  ],
  build: { format: "directory" },
  server: { host: true, port: 4321 },
});
