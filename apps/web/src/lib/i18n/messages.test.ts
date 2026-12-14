import { describe, expect, test } from "vitest";

import { LOCALES } from "./locales.js";
import en from "./messages/en/index.js";
import { isPlural, type Message, type MessageTree } from "./translate.js";

const modules = import.meta.glob<{ default: MessageTree }>("./messages/*/index.ts", {
  eager: true,
});

function flatten(tree: MessageTree, prefix = ""): Map<string, Message> {
  const out = new Map<string, Message>();
  for (const [key, value] of Object.entries(tree)) {
    const path = `${prefix}${key}`;
    if (typeof value === "string" || isPlural(value)) out.set(path, value);
    else for (const [k, v] of flatten(value, `${path}.`)) out.set(k, v);
  }
  return out;
}

function placeholders(message: Message): Set<string> {
  const texts = typeof message === "string" ? [message] : Object.values(message);
  const names = new Set<string>();
  for (const text of texts) {
    for (const match of (text ?? "").matchAll(/\{(\w+)\}/g)) names.add(match[1] as string);
  }
  return names;
}

const english = flatten(en as unknown as MessageTree);
const translated = LOCALES.filter((locale) => locale.id !== "en");

describe.each(translated)("$id messages", (locale) => {
  const module = modules[`./messages/${locale.id}/index.ts`];

  test("ships a message folder", () => {
    expect(module).toBeDefined();
  });

  const messages = flatten(module?.default ?? {});

  test("has no keys that English lacks", () => {
    const extra = [...messages.keys()].filter((key) => !english.has(key));
    expect(extra).toEqual([]);
  });

  test("only uses placeholders the English message provides", () => {
    const bad: string[] = [];
    for (const [key, message] of messages) {
      const allowed = placeholders(english.get(key) as Message);
      for (const name of placeholders(message)) {
        if (!allowed.has(name)) bad.push(`${key}: {${name}}`);
      }
    }
    expect(bad).toEqual([]);
  });

  test("gives plurals every form the language needs", () => {
    const categories = new Intl.PluralRules(locale.id).resolvedOptions().pluralCategories;
    const missing: string[] = [];
    for (const [key, message] of messages) {
      if (!isPlural(message)) continue;
      for (const category of categories) {
        if (!(category in message)) missing.push(`${key}.${category}`);
      }
    }
    expect(missing).toEqual([]);
  });

  // en-GB is an overlay; every other locale must translate every message.
  if (locale.id !== "en-GB") {
    test("covers every English message", () => {
      const absent = [...english.keys()].filter((key) => !messages.has(key));
      expect(absent).toEqual([]);
    });
  }
});
