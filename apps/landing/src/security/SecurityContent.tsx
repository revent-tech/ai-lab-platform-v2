import { useMessages } from "use-intl";
import { BuiltSection } from "./BuiltSection.tsx";
import { ContactSection } from "./ContactSection.tsx";
import { FaqSection } from "./FaqSection.tsx";
import { IntroSection } from "./IntroSection.tsx";
import { LifecycleSection } from "./LifecycleSection.tsx";
import { StatusSection } from "./StatusSection.tsx";
import { SubprocessorsSection } from "./SubprocessorsSection.tsx";
import type { Doc } from "./types.ts";
import { useRich } from "./useRich.tsx";

/**
 * The security page. Its copy comes from the app's own /security page, so a change there must
 * be made here too. Inline markup in the messages: <em> for the gradient words in the title,
 * <b> for emphasis, <mail> for an address that is also its own text, and <privacy> for the
 * link to the privacy policy.
 */
export function SecurityContent() {
  const doc: Doc = useMessages().security;
  const rich = useRich();

  return (
    <>
      <main>
        <IntroSection doc={doc} rich={rich} />
        <BuiltSection doc={doc} rich={rich} />
        <LifecycleSection doc={doc} rich={rich} />
        <FaqSection doc={doc} rich={rich} />
        <SubprocessorsSection doc={doc} rich={rich} />
        <StatusSection doc={doc} />
        <ContactSection doc={doc} />
      </main>
    </>
  );
}
