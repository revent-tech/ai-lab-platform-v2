/** How a form post ended: which endpoint, and why if it failed. Never what the visitor typed. */
export type FormResult = { endpoint: string; error?: string; status?: number };

const listeners: ((result: FormResult) => void)[] = [];

/**
 * Adds a listener for form posts. `sentry.client.ts` and `posthog.client.ts` do, so that the
 * islands do not import either SDK; when neither is set up, nobody listens.
 */
export const onFormResult = (listen: (result: FormResult) => void) => void listeners.push(listen);

export const reportFormResult = (result: FormResult) =>
  listeners.forEach((listen) => listen(result));
