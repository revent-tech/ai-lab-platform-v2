// Runs inline in each page's <head>, before first paint, so the theme never flashes.
// Reads the Revent AI Lab app's own `revent.theme` key: "light" or "dark" is a saved
// choice; "system", or nothing saved, follows the OS setting. See theme.ts.
try {
  var saved = localStorage.getItem("revent.theme");
  var dark =
    saved === "dark" || (saved !== "light" && matchMedia("(prefers-color-scheme: dark)").matches);
  document.documentElement.dataset.theme = dark ? "dark" : "light";
} catch {
  // Storage blocked: keep the default dark theme.
}
