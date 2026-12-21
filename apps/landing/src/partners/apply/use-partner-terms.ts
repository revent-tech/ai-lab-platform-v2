import { useEffect, useState } from "react";
import { fetchPartnerTerms, type PartnerTerms } from "@/lib/forms-api.ts";

/**
 * The terms come from the app, which records consent against their version: `undefined` while
 * loading, `null` when they could not be read.
 */
export function usePartnerTerms(lang: "en" | "ar") {
  const [terms, setTerms] = useState<PartnerTerms | null | undefined>(undefined);

  const reload = () => {
    setTerms(undefined);
    void fetchPartnerTerms(lang).then(setTerms);
  };
  useEffect(() => {
    let current = true;
    void fetchPartnerTerms(lang).then((value) => current && setTerms(value));
    return () => {
      current = false;
    };
  }, [lang]);

  return { terms, reload };
}
