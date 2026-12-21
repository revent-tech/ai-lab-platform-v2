import { CONTACT_EMAIL } from "@/contact.ts";

/** A mailto link to the team that carries the answers as plain text, as a way round a failed send. */
export function mailtoLink(subject: string, rows: readonly (readonly [string, string])[]) {
  const body = rows.map(([k, v]) => `${k}: ${v}`).join("\n");
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
