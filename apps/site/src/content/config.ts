import { defineCollection } from "astro:content";
import { docsSchema, i18nSchema } from "@astrojs/starlight/schema";

export const collections = {
  docs: defineCollection({ schema: docsSchema() }),
  // Starlight ships UI strings for most locales but not Bengali or Urdu; those live here.
  i18n: defineCollection({ type: "data", schema: i18nSchema() }),
};
