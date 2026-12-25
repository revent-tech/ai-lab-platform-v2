import source from "@kit/Marketing/Copy bank.txt?raw";

const sentenceCase = (heading: string) => {
  const text = heading.replace(/\s+\/\s+/g, ": ").toLowerCase();
  return (text.charAt(0).toUpperCase() + text.slice(1)).replace("arabic", "Arabic");
};

/** The kit's copy bank: blocks apart by a blank line, each with a heading in capitals. */
export const copyBank = source
  .trim()
  .split(/\r?\n\s*\n/)
  .slice(1)
  .map((block) => {
    const [heading = "", ...lines] = block.split(/\r?\n/);
    return {
      title: sentenceCase(heading),
      text: lines.join("\n"),
      arabic: heading.startsWith("ARABIC"),
    };
  });
