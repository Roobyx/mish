/**
 * Plural message: one form per CLDR category. `other` is required; languages use
 * whichever of the rest they need (Arabic uses all six, Japanese only `other`).
 */
export interface PluralForms {
  zero?: string;
  one?: string;
  two?: string;
  few?: string;
  many?: string;
  other: string;
}

export type Message = string | PluralForms;

const PLURAL_CATEGORIES = new Set(["zero", "one", "two", "few", "many", "other"]);

type PluralCategory = keyof PluralForms;

/** True for an object whose keys are all CLDR categories, including `other`. */
type IsPlural<T> = T extends { other: string }
  ? Exclude<keyof T, PluralCategory> extends never
    ? true
    : false
  : false;

export interface MessageTree {
  [key: string]: Message | MessageTree;
}

/** Same shape as the English tree, with every leaf widened so translations can differ. */
export type Translation<T> = {
  [K in keyof T]: T[K] extends string
    ? string
    : IsPlural<T[K]> extends true
      ? PluralForms
      : Translation<T[K]>;
};

/** A translation that only overrides some messages (used for regional overlays). */
export type PartialTranslation<T> = {
  [K in keyof T]?: T[K] extends string
    ? string
    : IsPlural<T[K]> extends true
      ? PluralForms
      : PartialTranslation<T[K]>;
};

/** Dotted path to every message leaf, e.g. `"settings.title"`. */
export type MessageKey<T, Prefix extends string = ""> = {
  [K in keyof T & string]: T[K] extends string
    ? `${Prefix}${K}`
    : IsPlural<T[K]> extends true
      ? `${Prefix}${K}`
      : MessageKey<T[K], `${Prefix}${K}.`>;
}[keyof T & string];

export type Params = Record<string, string | number>;

export function isPlural(value: unknown): value is PluralForms {
  if (typeof value !== "object" || value === null) return false;
  if (typeof (value as PluralForms).other !== "string") return false;
  return Object.keys(value).every((key) => PLURAL_CATEGORIES.has(key));
}

export function lookup(tree: MessageTree | undefined, key: string): Message | undefined {
  let node: Message | MessageTree | undefined = tree;
  for (const part of key.split(".")) {
    if (node === undefined || typeof node === "string" || isPlural(node)) return undefined;
    node = node[part];
  }
  return typeof node === "string" || isPlural(node) ? node : undefined;
}

/** Recursively overlay `patch` onto `base` (used for en-GB on top of en). */
export function overlay(base: MessageTree, patch: MessageTree): MessageTree {
  const out: MessageTree = { ...base };
  for (const [key, value] of Object.entries(patch)) {
    const current = out[key];
    out[key] =
      typeof value === "object" &&
      !isPlural(value) &&
      typeof current === "object" &&
      !isPlural(current)
        ? overlay(current, value)
        : value;
  }
  return out;
}

const pluralRulesCache = new Map<string, Intl.PluralRules>();
const numberFormatCache = new Map<string, Intl.NumberFormat>();

function pluralRules(locale: string): Intl.PluralRules {
  let rules = pluralRulesCache.get(locale);
  if (!rules) {
    rules = new Intl.PluralRules(locale);
    pluralRulesCache.set(locale, rules);
  }
  return rules;
}

function numberFormat(locale: string): Intl.NumberFormat {
  let format = numberFormatCache.get(locale);
  if (!format) {
    format = new Intl.NumberFormat(locale);
    numberFormatCache.set(locale, format);
  }
  return format;
}

/**
 * Render a message: pick the plural form for `params.count`, then substitute
 * `{name}` placeholders. Numeric params are formatted for the locale.
 */
export function render(locale: string, message: Message, params?: Params): string {
  let template: string;
  if (isPlural(message)) {
    const count = Number(params?.count ?? 0);
    const category = pluralRules(locale).select(count) as keyof PluralForms;
    // An exact zero may have its own wording even where CLDR has no zero category.
    template = (count === 0 ? message.zero : undefined) ?? message[category] ?? message.other;
  } else {
    template = message;
  }
  if (!params) return template;
  return template.replace(/\{(\w+)\}/g, (match, name: string) => {
    const value = params[name];
    if (value === undefined) return match;
    return typeof value === "number" ? numberFormat(locale).format(value) : value;
  });
}
