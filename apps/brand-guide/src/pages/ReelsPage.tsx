import { Captions } from "@/reels/Captions.tsx";
import { ReelFiles } from "@/reels/ReelFiles.tsx";
import { SafeAreas } from "@/reels/SafeAreas.tsx";
import { Storyboard } from "@/reels/Storyboard.tsx";

export function ReelsPage() {
  return (
    <>
      <Storyboard />
      <SafeAreas />
      <Captions />
      <ReelFiles />
    </>
  );
}
