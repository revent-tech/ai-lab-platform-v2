import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@repo/ui/components/table";
import { Section } from "@/guide/Section.tsx";

const SETTINGS = [
  ["Frame", "1080 × 1920, 60 fps", "1920 × 1080, 30 or 60 fps"],
  ["Length", "35 s, with 5 s for the close", "40 s for an offer, up to 2 min 30 s for a tour"],
  ["Video", "H.264 MP4, BT.709, CRF 16", "The same, plus a lighter copy for the web"],
  ["Audio", "AAC stereo, 48 kHz, 256 kbps", "The same"],
  ["Safe area", "14% top, 20% bottom, 6% sides", "6% top, 8% bottom, 5% sides"],
  [
    "Deliver",
    "Captioned version, clean master, SRT, WebVTT, cover",
    "Clean master, WebVTT, poster for each theme",
  ],
] as const;

export function Export() {
  return (
    <Section
      id="export"
      title="Export"
      text="Then watch the file on a phone with the sound off, and check the first frame, the last frame and the link."
    >
      <Table variant="framed" label="Export settings">
        <TableHeader>
          <TableRow>
            <TableHead>Setting</TableHead>
            <TableHead>Reel</TableHead>
            <TableHead>Film</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {SETTINGS.map(([name, reel, film]) => (
            <TableRow key={name}>
              <TableCell className="font-semibold">{name}</TableCell>
              <TableCell>{reel}</TableCell>
              <TableCell>{film}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Section>
  );
}
