import { useSyncExternalStore } from "react";

/** What the visitor chose; "system" follows the OS setting. */
export type ThemePreference = "system" | "light" | "dark";

const KEY = "theme";
const ORDER: ThemePreference[] = ["system", "light", "dark"];
const media = matchMedia("(prefers-color-scheme: dark)");
const listeners = new Set<() => void>();

function readStored(): ThemePreference {
  try {
    const saved = localStorage.getItem(KEY);
    if (saved === "light" || saved === "dark") return saved;
  } catch {
    // Storage can be blocked; fall back to the OS setting.
  }
  return "system";
}

let preference = readStored();

/** Put the resolved theme on <html>, as the inline script in index.html does before first paint. */
function apply() {
  const dark = preference === "dark" || (preference === "system" && media.matches);
  document.documentElement.dataset.theme = dark ? "dark" : "light";
}

media.addEventListener("change", () => {
  if (preference === "system") apply();
});

function setPreference(next: ThemePreference) {
  preference = next;
  try {
    if (next === "system") localStorage.removeItem(KEY);
    else localStorage.setItem(KEY, next);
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
