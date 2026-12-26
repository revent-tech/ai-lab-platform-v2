/** Where everything sits on a canvas. Tall formats stack; wide ones put the artwork beside. */
export function layoutOf(W: number, H: number, rtl: boolean) {
  const tall = H >= W;
  const story = H > W * 1.5;
  const strip = W / H > 2.5;
  const profile = W / H >= 4;

  const pad = Math.round(W * (tall ? 0.068 : 0.055));
  const top = story ? 284 : tall ? 92 : pad;
  const width = tall ? W - pad * 2 : profile ? W * 0.46 : W * 0.54;

  return {
    // A profile picture covers the start of a banner, so its text begins further in.
    x: profile ? W * 0.245 : pad,
    width,
    art: {
      x: tall ? W * (rtl ? 0.34 : 0.66) : W * (profile ? 0.84 : 0.796),
      y: tall ? H * (story ? 0.536 : 0.567) : H * 0.5,
      size: tall ? Math.min(W * 0.545, H * 0.398) : H * (strip ? 0.91 : 0.82),
    },
    logo: { width: strip ? 179 : tall ? 255 : 202, y: tall ? top : strip ? 44 : 55 },
    headline: {
      y: tall ? top + H * (story ? 0.045 : 0.086) : H * (strip ? 0.313 : 0.261),
      height: tall ? H * (story ? 0.163 : 0.207) : H * (strip ? 0.27 : 0.315),
      size: tall ? 107 : strip ? 72 : 78,
    },
    /** On wide formats the supporting line follows the headline, whatever its height. */
    text: (headlineHeight: number) => {
      const y = tall
        ? story
          ? H - 606
          : H * 0.771
        : H * (strip ? 0.313 : 0.261) + headlineHeight + (strip ? 8 : 20);
      return {
        y,
        width: tall ? W * (story ? 0.84 : 0.72) : width * 0.97,
        height: tall ? (story ? 107 : H * 0.079) : Math.max(34, H * 0.78 - y),
        size: tall ? 37 : strip ? 26 : 30,
      };
    },
    footer: {
      y: tall ? (story ? H - 425 : H * 0.879) : H * (strip ? 0.855 : 0.866),
      size: tall ? 29 : strip ? 22 : 23,
    },
  };
}
