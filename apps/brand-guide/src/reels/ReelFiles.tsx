import script from "@kit/Reels/CEO-Brain-reel-script.md?url";
import cover from "@kit/Reels/CEO-Brain-cover.jpg";
import srt from "@kit/Reels/CEO-Brain.en.srt?url";
import vtt from "@kit/Reels/CEO-Brain.en.vtt?url";
import storyboard from "@kit/Reels/Storyboard.csv?url";
import { DownloadList } from "@/guide/DownloadList.tsx";
import { Section } from "@/guide/Section.tsx";

const FILES = [
  {
    name: "Storyboard",
    text: "A CSV with empty columns for a new script, screen copy and owner",
    url: storyboard,
    file: "Storyboard.csv",
  },
  {
    name: "Script",
    text: "CEO Brain: was it 500 or 5,000? An early draft in Markdown",
    url: script,
    file: "CEO-Brain-reel-script.md",
  },
  {
    name: "Captions, SRT",
    text: "English, timed to the earlier edit",
    url: srt,
    file: "CEO-Brain.en.srt",
  },
  {
    name: "Captions, WebVTT",
    text: "The same captions for the web",
    url: vtt,
    file: "CEO-Brain.en.vtt",
  },
  { name: "Cover", text: "1080 × 1920", url: cover, file: "CEO-Brain-cover.jpg" },
];

export function ReelFiles() {
  return (
    <Section
      id="reel-files"
      title="Files"
      text="From the CEO Brain reel, to start a new one from. The finished reel, its footage and its sound are in the revent-film project."
    >
      <DownloadList files={FILES} />
    </Section>
  );
}
