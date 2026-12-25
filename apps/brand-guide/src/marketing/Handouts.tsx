import artwork from "@kit/Agent artwork.png";
import guide from "@kit/Brand guide.pdf?url";
import onePagerAr from "@landing/revent-ai-lab-one-pager-ar.pdf?url";
import onePagerEn from "@landing/revent-ai-lab-one-pager-en.pdf?url";
import { DownloadList } from "@/guide/DownloadList.tsx";
import { Section } from "@/guide/Section.tsx";

const FILES = [
  {
    name: "One-pager, English",
    text: "The PDF the landing page offers",
    url: onePagerEn,
    file: "Revent-EN.pdf",
  },
  {
    name: "One-pager, Arabic",
    text: "The PDF the landing page offers",
    url: onePagerAr,
    file: "Revent-AR.pdf",
  },
  {
    name: "Brand guide PDF",
    text: "The kit's 16 pages, for people outside the team",
    url: guide,
    file: "Revent-brand-guide.pdf",
  },
  {
    name: "Agent artwork sheet",
    text: "All 14 forms on one image",
    url: artwork,
    file: "Revent-agent-artwork.png",
  },
];

export function Handouts() {
  return (
    <Section id="handouts" title="Handouts" text="Finished files to send as they are.">
      <DownloadList files={FILES} />
    </Section>
  );
}
