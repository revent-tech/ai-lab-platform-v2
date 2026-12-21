import { useState } from "react";
import { TURNSTILE_SITE_KEY } from "./env.ts";
import { postForm, type FormError, type FormResult } from "./forms-api.ts";

export type SubmitStatus = "idle" | "sending" | "sent";

/**
 * Sending a form to the app: the status, the last error, and the anti-spam inputs (the honeypot
 * and the Turnstile token) that go with every attempt.
 */
export function useSubmission(endpoint: "bespoke-leads" | "partner-applications") {
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [error, setError] = useState<FormError | "">("");
  const [token, setToken] = useState<string | null>(null);
  // A Turnstile token works once, so each failed attempt needs a fresh widget.
  const [attempts, setAttempts] = useState(0);
  const [fax, setFax] = useState("");

  const send = async (body: object): Promise<FormResult> => {
    setStatus("sending");
    setError("");
    const result = await postForm(endpoint, { ...body, fax, captchaToken: token ?? undefined });
    if (result.ok) {
      setStatus("sent");
    } else {
      setStatus("idle");
      setError(result.error);
      setAttempts((n) => n + 1);
    }
    return result;
  };

  return {
    status,
    error,
    clearError: () => setError(""),
    token,
    setToken,
    attempts,
    fax,
    setFax,
    send,
    /** Not while a send is out, and not before Turnstile has answered, when it is in use. */
    canSend: status !== "sending" && (!TURNSTILE_SITE_KEY || !!token),
  };
}

export type Submission = ReturnType<typeof useSubmission>;
