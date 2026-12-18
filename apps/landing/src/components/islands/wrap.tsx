import type { ReactNode } from "react";
import { Providers } from "../Providers.tsx";

export type Base = { locale: "en" | "ar"; path: string; messages: Record<string, unknown> };

export const wrap = (p: Base, node: ReactNode) => (
  <Providers locale={p.locale} path={p.path} messages={p.messages}>
    {node}
  </Providers>
);

/** The tour dialog opens when any island dispatches this event. */
export const OPEN_TOUR = "open-tour";
