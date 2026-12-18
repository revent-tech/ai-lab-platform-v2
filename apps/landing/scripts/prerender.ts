/**
 * Fills each built page's empty <div id="root"> with its rendered markup, so the HTML holds the
 * page's content before any JavaScript runs. Runs after `vite build` and the server build of
 * src/entry-server.tsx (see the build script in package.json).
 */
import { readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { pathToFileURL } from "node:url";

const dist = new URL("../dist/", import.meta.url).pathname;
const ssrDir = new URL("../node_modules/.ssr/", import.meta.url).pathname;
const { render } = (await import(pathToFileURL(join(ssrDir, "entry-server.js")).href)) as {
  render: (path: string) => string;
};

/** Every built page: each index.html, plus the two 404 pages. */
function pages(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return name === "assets" ? [] : pages(path);
    return name === "index.html" || name === "404.html" ? [path] : [];
  });
}

const EMPTY_ROOT = '<div id="root"></div>';
let count = 0;
for (const file of pages(dist)) {
  const html = readFileSync(file, "utf8");
  if (!html.includes(EMPTY_ROOT)) throw new Error(`${file}: no empty #root to fill`);
  const urlPath =
    "/" +
    relative(dist, file)
      .split(sep)
      .join("/")
      .replace(/index\.html$/, "");
  const markup = render(urlPath);
  writeFileSync(
    file,
    html.replace(EMPTY_ROOT, () => `<div id="root">${markup}</div>`),
  );
  count++;
}
rmSync(ssrDir, { recursive: true, force: true });
console.log(`Pre-rendered ${count} pages.`);
