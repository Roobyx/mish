import {
  DEFAULT_LOCALE,
  type LocaleId,
  localeById,
  readStoredLocale,
  storeLocale,
} from "./locales.js";
import en, { type EnglishMessages } from "./messages/en/index.js";
import {
  lookup,
  type MessageKey,
  type MessageTree,
  overlay,
  type Params,
  render,
} from "./translate.js";

export type Key = MessageKey<EnglishMessages>;

type Loader = () => Promise<{ default: MessageTree }>;

// Every locale except English is code-split and fetched on first use.
const loaders = import.meta.glob<{ default: MessageTree }>("./messages/*/index.ts");

function loaderFor(id: LocaleId): Loader | undefined {
  return loaders[`./messages/${id}/index.ts`];
}

const english = en as unknown as MessageTree;
const dictionaries = new Map<LocaleId, MessageTree>([["en", english]]);

let current = $state<LocaleId>(DEFAULT_LOCALE);

async function load(id: LocaleId): Promise<MessageTree> {
  const cached = dictionaries.get(id);
  if (cached) return cached;
  const loader = loaderFor(id);
  if (!loader) return english;
  const tree = (await loader()).default;
  // Regional variants only carry their differences; fill the rest from English.
  const full = id === "en-GB" ? overlay(english, tree) : tree;
  dictionaries.set(id, full);
  return full;
}

function applyDocument(id: LocaleId): void {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  root.lang = id;
  root.dir = localeById(id).dir;
}

/** Active locale id; reading it inside a component or `$derived` subscribes to changes. */
export function locale(): LocaleId {
  return current;
}

export function isRtl(): boolean {
  return localeById(current).dir === "rtl";
}

/** Switch language, fetching its messages first so the UI never shows raw keys. */
export async function setLocale(id: LocaleId): Promise<void> {
  await load(id);
  current = id;
  storeLocale(id);
  applyDocument(id);
}

/** Load the saved or browser-preferred locale before the app mounts. */
export async function initLocale(): Promise<void> {
  const id = readStoredLocale();
  try {
    await load(id);
    current = id;
  } catch {
    current = DEFAULT_LOCALE;
  }
  applyDocument(current);
}

/** Translate a message key, falling back to English when a locale lacks it. */
export function t(key: Key, params?: Params): string {
  const id = current;
  const message = lookup(dictionaries.get(id), key) ?? lookup(english, key);
  if (message === undefined) return key;
  return render(id, message, params);
}
