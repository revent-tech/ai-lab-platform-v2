/**
 * What the landing reports, and with which properties. Every event is named here, as object_action
 * in the past tense. Properties never hold anything a visitor typed.
 */
export type LandingEvents = {
  agent_viewed: { agent: string };
  pricing_viewed: Record<never, never>;
  tour_played: { video: string };
  /** `location` is the part of the page the link is in. */
  cta_clicked: { cta: string; location: string };
  form_started: { form: string };
  /** `step` counts from 1. */
  form_step_completed: { form: string; step: number };
  form_submitted: { form: string };
  form_failed: { form: string; error: string; status?: number };
};
export type EventName = keyof LandingEvents;
type Listener = <N extends EventName>(name: N, properties: LandingEvents[N]) => void;

const listeners = new Set<Listener>();

/**
 * Hears every event. `sentry.client.ts` and `posthog.client.ts` listen, so that the islands do not
 * import either SDK; when neither is set up, nobody does.
 */
export const onTrack = (listener: Listener) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

export const track: Listener = (name, properties) =>
  listeners.forEach((listener) => listener(name, properties));
