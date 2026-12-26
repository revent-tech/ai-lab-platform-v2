import { useEffect, useSyncExternalStore } from "react";
import { decodeHash } from "@/lib/hash.ts";
import { pageOf } from "@/pages/pages.ts";

const currentHash = () => decodeHash(location.hash);

function subscribe(onChange: () => void) {
  addEventListener("hashchange", onChange);
  return () => removeEventListener("hashchange", onChange);
}

const useHash = () => useSyncExternalStore(subscribe, currentHash);

/** What follows the page's id in the hash: "launch" in #studio/launch. */
export const useHashParam = () => useHash().split("/")[1];

/** The page named by the URL's hash. A link to a section opens its page, then scrolls to it. */
export function usePage() {
  const id = useHash().split("/")[0]!;
  const page = pageOf(id);

  useEffect(() => {
    const section = document.getElementById(id);
    // Smooth scrolling is for moving within a page; a new page starts where it should be.
    if (section) section.scrollIntoView({ behavior: "instant" });
    else scrollTo({ top: 0, behavior: "instant" });
  }, [id]);

  return page;
}
