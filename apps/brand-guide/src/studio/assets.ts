import logoDark from "@kit/Identity/revent-lab-logo-dark.svg";
import logo from "@kit/Identity/revent-lab-logo.svg";
import { agent } from "@/guide/agents.ts";

const loaded = new Map<string, Promise<HTMLImageElement>>();

function load(url: string) {
  let image = loaded.get(url);
  if (!image) {
    const element = new Image();
    element.src = url;
    image = element.decode().then(() => element);
    // A failed download is tried again next time.
    image.catch(() => loaded.delete(url));
    loaded.set(url, image);
  }
  return image;
}

/** A canvas does not wait for fonts, so they are asked for by name. */
const loadFonts = () =>
  Promise.all([
    document.fonts.load('700 42px "Manrope"'),
    document.fonts.load('500 38px "DM Sans"'),
    document.fonts.load('600 44px "IBM Plex Sans Arabic"', "عربي"),
  ]);

/** Everything a graphic with this agent's artwork needs before it can be drawn. */
export async function loadStudio(artwork: string) {
  const [image, light, dark] = await Promise.all([
    load(agent(artwork).image),
    load(logo),
    load(logoDark),
    loadFonts(),
  ]);
  return { artwork: image, logo: light, logoDark: dark };
}

export type StudioImages = Awaited<ReturnType<typeof loadStudio>>;
