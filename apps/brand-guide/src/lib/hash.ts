/** The text of a URL's hash. A damaged link, such as `#100%`, is read as it is written. */
export function decodeHash(hash: string) {
  const text = hash.slice(1);
  try {
    return decodeURIComponent(text);
  } catch {
    return text;
  }
}
