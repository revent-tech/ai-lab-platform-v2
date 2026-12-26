import source from "@kit/Reels/Storyboard.csv?raw";
import { parseCsv } from "@/lib/csv.ts";

const stills = import.meta.glob<string>("@kit/Reels/scene-*.jpg", {
  eager: true,
  query: "?url",
  import: "default",
});

/** A still's file name ends in the second it was taken at. */
const byTime = Object.entries(stills)
  .map(([path, url]) => ({ at: Number(/scene-(\d+)/.exec(path)![1]), url }))
  .sort((a, b) => a.at - b.at);

/** The CEO Brain reel, beat by beat: one still for each row of the storyboard. */
export const storyboard = parseCsv(source).map((row, i) => ({
  time: `${row.Seconds} s`,
  beat: row.Beat!,
  action: row["Reference action"]!,
  still: byTime[i]!.url,
}));
