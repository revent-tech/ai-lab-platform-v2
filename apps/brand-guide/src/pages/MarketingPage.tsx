import { BeforePublishing } from "@/marketing/BeforePublishing.tsx";
import { Campaigns } from "@/marketing/Campaigns.tsx";
import { Canvases } from "@/marketing/Canvases.tsx";
import { CopyBank } from "@/marketing/CopyBank.tsx";
import { EmailTemplate } from "@/marketing/EmailTemplate.tsx";
import { Handouts } from "@/marketing/Handouts.tsx";

export function MarketingPage() {
  return (
    <>
      <Campaigns />
      <Canvases />
      <CopyBank />
      <EmailTemplate />
      <Handouts />
      <BeforePublishing />
    </>
  );
}
