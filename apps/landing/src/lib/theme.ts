import { useSyncExternalStore } from "react";

/** What the visitor chose; "system" follows the OS setting. */
export type ThemePreference = "system" | "light" | "dark";

/**
 * The Revent AI Lab app's own key and values (its src/components/theme/theme-preference.ts),
 * so the landing and the app share one choice when served from the same host.
 */
const KEY = "revent.theme";
const ORDER: ThemePreference[] = ["system", "light", "dark"];
const browser = typeof window !== "undefined";
const media = browser ? matchMedia("(prefers-color-scheme: dark)") : null;
const listeners = new Set<() => void>();

function readStored(): ThemePreference {
  if (!browser) return "system";
  try {
    const saved = localStorage.getItem(KEY);
    if (saved === "light" || saved === "dark" || saved === "system") return saved;
  } catch {
    // Storage can be blocked; fall back to the OS setting.
  }
  return "system";
}

let preference = readStored();

/** Put the resolved theme on <html>, as theme-init.js does before first paint. */
function apply() {
  if (!browser) return;
  const dark = preference === "dark" || (preference === "system" && !!media?.matches);
  document.documentElement.dataset.theme = dark ? "dark" : "light";
}

// Settle once at startup: the script in <head> read the OS setting before the page loaded, and a
// browser can still correct it by now, such as the first page of a new Incognito window.
apply();

media?.addEventListener("change", () => {
  if (preference === "system") apply();
});

// A choice made in another tab, on the landing or in the app, applies here too.
if (browser)
  window.addEventListener("storage", (e) => {
    if (e.key !== KEY && e.key !== null) return;
    preference = readStored();
    apply();
    listeners.forEach((cb) => cb());
  });

function setPreference(next: ThemePreference) {
  preference = next;
  try {
    localStorage.setItem(KEY, next);
  } catch {
    // Storage can be blocked; the choice then lasts for this visit only.
  }
  apply();
  listeners.forEach((cb) => cb());
}

export function useTheme() {
  const current = useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    () => preference,
    () => "system" as ThemePreference,
  );

  const next = ORDER[(ORDER.indexOf(current) + 1) % ORDER.length]!;
  return { preference: current, next, setPreference, cycle: () => setPreference(next) };
}
