// Runs inline in each page's <head>, before first paint, so the theme never flashes.
// "light" or "dark" is a saved choice; anything else follows the OS setting. See theme.ts.
try {
  var saved = localStorage.getItem("theme");
  var dark =
    saved === "dark" || (saved !== "light" && matchMedia("(prefers-color-scheme: dark)").matches);
  document.documentElement.dataset.theme = dark ? "dark" : "light";
} catch {
  // Storage blocked: keep the default dark theme.
}
