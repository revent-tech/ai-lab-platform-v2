import { useEffect, useState } from "react";
import { getPartnerTerms, type PartnerTermsResponse } from "@/services/forms-service.ts";

/**
 * The terms come from the app, which records consent against their version: `undefined` while
 * loading, `null` when they could not be read.
 */
export function usePartnerTerms(lang: "en" | "ar") {
  const [terms, setTerms] = useState<PartnerTermsResponse | null | undefined>(undefined);

  const reload = () => {
    setTerms(undefined);
    void getPartnerTerms({ locale: lang }).then(setTerms);
  };
  useEffect(() => {
    let current = true;
    void getPartnerTerms({ locale: lang }).then((value) => current && setTerms(value));
    return () => {
      current = false;
    };
  }, [lang]);

  return { terms, reload };
}
