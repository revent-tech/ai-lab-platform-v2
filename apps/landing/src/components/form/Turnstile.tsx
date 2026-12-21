import { useEffect, useRef } from "react";
import { TURNSTILE_SITE_KEY } from "@/lib/env.ts";

type Api = {
  render: (el: HTMLElement, options: Record<string, unknown>) => string;
  reset: (id: string) => void;
  remove: (id: string) => void;
};
declare global {
  interface Window {
    turnstile?: Api;
  }
}

let script: Promise<void> | undefined;
const load = () =>
  (script ??= new Promise<void>((resolve, reject) => {
    const el = document.createElement("script");
    el.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
    el.async = true;
    el.onload = () => resolve();
    el.onerror = () => {
      script = undefined;
      reject(new Error("Turnstile failed to load"));
    };
    document.head.append(el);
  }));

/**
 * The Cloudflare Turnstile widget. It renders nothing without a site key. `onToken` gets the
 * token, or null when it expires or fails. `onUnavailable` is called when the widget's script cannot
 * load (an ad blocker, say), so the form can still be sent and show the app's answer. A token works
 * once, so change `resetKey` after every submit attempt to ask for a new one.
 */
export function Turnstile({
  onToken,
  onUnavailable,
  language,
  resetKey,
}: {
  onToken: (token: string | null) => void;
  onUnavailable?: () => void;
  language: "en" | "ar";
  resetKey?: number;
}) {
  const box = useRef<HTMLDivElement>(null);
  const widget = useRef<string | undefined>(undefined);
  const callback = useRef(onToken);
  const unavailable = useRef(onUnavailable);
  useEffect(() => {
    callback.current = onToken;
    unavailable.current = onUnavailable;
  });

  useEffect(() => {
    if (!TURNSTILE_SITE_KEY) return;
    let cancelled = false;
    load()
      .then(() => {
        if (cancelled || !box.current || !window.turnstile) return;
        widget.current = window.turnstile.render(box.current, {
          sitekey: TURNSTILE_SITE_KEY,
          language,
          callback: (token: string) => callback.current(token),
          "expired-callback": () => callback.current(null),
          "error-callback": () => callback.current(null),
        });
      })
      .catch(() => {
        callback.current(null);
        unavailable.current?.();
      });
    return () => {
      cancelled = true;
      if (widget.current) window.turnstile?.remove(widget.current);
      widget.current = undefined;
      callback.current(null);
    };
  }, [language]);

  useEffect(() => {
    if (resetKey && widget.current) {
      window.turnstile?.reset(widget.current);
      callback.current(null);
    }
  }, [resetKey]);

  if (!TURNSTILE_SITE_KEY) return null;
  return <div ref={box} className="mt-4" dir="ltr" />;
}
