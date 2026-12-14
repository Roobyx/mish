import { mount } from "svelte";

import App from "./AuthGate.svelte";
import { initLocale } from "./lib/i18n/state.svelte.js";
import { applyStoredLayout } from "./lib/shell-layout.js";
import { applyStoredTheme } from "./lib/theme.js";
import "./app.css";

applyStoredTheme();
applyStoredLayout();
// Load the language before mounting so the first paint is already translated.
await initLocale();

const target = document.getElementById("app");
if (!target) {
  throw new Error("#app mount point not found");
}

const app = mount(App, { target });

export default app;
