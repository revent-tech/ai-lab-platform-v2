/** The page locale selects the narration. Follow the resolved theme, including OS and tab changes. */
export function syncTourTheme(video: HTMLVideoElement) {
  const root = document.documentElement;
  const light = { src: video.src, poster: video.poster };
  const dark = {
    src: new URL(video.dataset.darkSrc!, document.baseURI).href,
    poster: video.dataset.darkPoster!,
  };

  // Keep the original position across rapid changes while the new file is still opening.
  let pending: { time: number; rate: number; playing: boolean } | undefined;
  video.addEventListener("loadedmetadata", () => {
    if (!pending) return;
    video.currentTime = pending.time;
    video.playbackRate = pending.rate;
    pending = undefined;
  });

  function sync() {
    const next = root.dataset.theme === "dark" ? dark : light;
    if (video.src === next.src) return;
    if (!pending && !video.ended && (!video.paused || video.currentTime > 0)) {
      pending = { time: video.currentTime, rate: video.playbackRate, playing: !video.paused };
    }

    video.poster = next.poster;
    video.preload = pending ? "metadata" : "none";
    video.src = next.src;
    if (pending?.playing) {
      // A further switch can interrupt play(). Native controls remain available.
      void video.play().catch(() => {});
    }
  }

  sync();
  new MutationObserver(sync).observe(root, { attributeFilter: ["data-theme"] });
}
