/** The address of this visit's PostHog recording, for Sentry to attach to its errors. */
let link: string | undefined;
let listener: ((link: string) => void) | undefined;

export const setReplayLink = (url: string) => {
  link = url;
  listener?.(url);
};

/** Called with the link once there is one, and again if a new recording starts. */
export const onReplayLink = (listen: (link: string) => void) => {
  listener = listen;
  if (link) listen(link);
};
