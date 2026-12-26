/** Rows of a CSV file as records keyed by its header. Handles quoted cells and a leading BOM. */
export function parseCsv(source: string): Record<string, string>[] {
  const rows: string[][] = [[]];
  for (const [, quoted, plain, end] of source
    .replace(/^\uFEFF/, "")
    .trim()
    .matchAll(/(?:"((?:[^"]|"")*)"|([^",\r\n]*))(,|\r?\n|$)/g)) {
    rows.at(-1)!.push(quoted?.replaceAll('""', '"') ?? plain ?? "");
    if (!end) break;
    if (end !== ",") rows.push([]);
  }
  const [header = [], ...records] = rows;
  return records.map((cells) =>
    Object.fromEntries(header.map((name, i) => [name, cells[i] ?? ""])),
  );
}
