/** A form post that failed: which endpoint and why. Never what the visitor typed. */
export type FormFailure = { endpoint: string; error: string; status?: number };

let listener: ((failure: FormFailure) => void) | undefined;

/**
 * Sets who hears about failed form posts. `sentry.client.ts` does, so that the islands do not
 * import the SDK themselves; without a DSN nobody listens.
 */
export const onFormFailure = (listen: (failure: FormFailure) => void) => {
  listener = listen;
};

export const reportFormFailure = (failure: FormFailure) => listener?.(failure);
