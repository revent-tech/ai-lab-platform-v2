export const isArabic = (text: string) => /[\u0600-\u06ff]/.test(text);

export function setFont(c: CanvasRenderingContext2D, text: string, size: number, heading: boolean) {
  const arabic = isArabic(text);
  const weight = arabic ? 600 : heading ? 700 : 500;
  const family = arabic ? "IBM Plex Sans Arabic" : heading ? "Manrope" : "DM Sans";
  c.font = `${weight} ${size}px "${family}"`;
  c.letterSpacing = arabic ? "0px" : `${(heading ? -0.048 : -0.016) * size}px`;
}

/** Breaks text into lines of at most `width`, keeping its own line breaks. */
function wrap(c: CanvasRenderingContext2D, text: string, width: number) {
  const lines: string[] = [];
  for (const paragraph of text.trim().split("\n")) {
    let line = "";
    for (const word of paragraph.split(/\s+/)) {
      const longer = line ? `${line} ${word}` : word;
      if (line && c.measureText(longer).width > width) {
        lines.push(line);
        line = word;
      } else line = longer;
    }
    if (line) lines.push(line);
  }
  return lines;
}

/** Draws text in a box, as large as fits up to `size`. Returns the height it took. */
export function drawText(
  c: CanvasRenderingContext2D,
  text: string,
  {
    x,
    y,
    width,
    height,
    size: largest,
    color,
    heading = false,
    rtl,
  }: {
    x: number;
    y: number;
    width: number;
    height: number;
    size: number;
    color: string;
    heading?: boolean;
    rtl: boolean;
  },
) {
  if (!text.trim()) return 0;
  const leading = isArabic(text) ? 1.37 : heading ? 1.09 : 1.31;
  let size = largest;
  let lines: string[];
  for (;;) {
    setFont(c, text, size, heading);
    lines = wrap(c, text, width);
    const fits =
      lines.length * size * leading <= height &&
      lines.every((line) => c.measureText(line).width <= width);
    if (fits || size <= 7) break;
    size -= 1;
  }
  c.fillStyle = color;
  c.textAlign = rtl ? "right" : "left";
  c.direction = rtl ? "rtl" : "ltr";
  c.textBaseline = "middle";
  const step = size * leading;
  lines.forEach((line, i) => c.fillText(line, x + (rtl ? width : 0), y + step * (i + 0.5)));
  return step * lines.length;
}
