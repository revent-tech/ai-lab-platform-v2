/** URL of an app API endpoint, such as `public/changelog`, with its query parameters. */
export function apiUrl(base: string, path: string, params: Record<string, string> = {}) {
  const url = new URL(path.replace(/^\//, ""), base.replace(/\/?$/, "/"));
  for (const [key, value] of Object.entries(params)) url.searchParams.set(key, value);
  return url;
}
