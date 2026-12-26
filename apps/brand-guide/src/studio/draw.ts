import tokens from "@kit/Source/brand-tokens.json";
import { agent } from "@/guide/agents.ts";
import type { StudioImages } from "@/studio/assets.ts";
import { drawScene } from "@/studio/draw-scene.ts";
import { drawText, isArabic, setFont } from "@/studio/draw-text.ts";
import { formatOf } from "@/studio/formats.ts";
import { layoutOf } from "@/studio/layout.ts";
import type { Design } from "@/studio/presets.ts";

const SITE = "ailab.revent.store";
/** Height by width, from the viewBox: browsers disagree on the natural size of an SVG. */
const LOGO_RATIO = 240.95 / 1152.17;

const THEMES = {
  light: {
    surface: tokens.semantic.light["surface-base"],
    ink: tokens.semantic.light["text-primary"],
    muted: tokens.semantic.light["text-secondary"],
    action: tokens.color["brand-indigo"],
  },
  dark: {
    surface: tokens.color["navy-950"],
    ink: tokens.semantic.dark["text-primary"],
    muted: tokens.semantic.dark["text-secondary"],
    action: tokens.color["accent-sky"],
  },
};

/** Draws a campaign graphic at full size. An Arabic headline mirrors the layout, not the logo. */
export function draw(canvas: HTMLCanvasElement, design: Design, images: StudioImages) {
  const { dark, artwork, headline, text, action } = design;
  const { width: W, height: H } = formatOf(design.format);
  canvas.width = W;
  canvas.height = H;
  const c = canvas.getContext("2d")!;
  const colors = THEMES[dark ? "dark" : "light"];
  const rtl = isArabic(headline);
  const { x, width, art, logo, headline: head, text: textBox, footer } = layoutOf(W, H, rtl);
  /** Boxes start at the left margin, or end at the right one in Arabic. */
  const startOf = (boxWidth: number) => (rtl ? x + width - boxWidth : x);

  c.fillStyle = colors.surface;
  c.fillRect(0, 0, W, H);
  drawScene(c, art, { image: images.artwork, accent: agent(artwork).accent, dark });

  const mark = dark ? images.logoDark : images.logo;
  c.drawImage(mark, startOf(logo.width), logo.y, logo.width, logo.width * LOGO_RATIO);

  const headlineHeight = drawText(c, headline, {
    ...head,
    x,
    width,
    color: colors.ink,
    heading: true,
    rtl,
  });
  const box = textBox(headlineHeight);
  drawText(c, text, { ...box, x: startOf(box.width), color: colors.muted, rtl });

  const actionWidth = width * 0.59;
  drawText(c, action, {
    x: startOf(actionWidth),
    y: footer.y - footer.size * 0.74,
    width: actionWidth,
    height: footer.size * 1.5,
    size: footer.size,
    color: colors.action,
    heading: true,
    rtl,
  });

  // The address takes the side the action leaves free.
  const siteFirst = rtl || !action.trim();
  setFont(c, SITE, footer.size * 0.86, false);
  c.fillStyle = colors.muted;
  c.direction = "ltr";
  c.textAlign = siteFirst ? "left" : "right";
  c.textBaseline = "middle";
  c.fillText(SITE, siteFirst ? x : x + width, footer.y);
}
