import { Agents } from "@/foundations/Agents.tsx";
import { Colors } from "@/foundations/Colors.tsx";
import { Identity } from "@/foundations/Identity.tsx";
import { Positioning } from "@/foundations/Positioning.tsx";
import { Shape } from "@/foundations/Shape.tsx";
import { Typography } from "@/foundations/Typography.tsx";
import { Voice } from "@/foundations/Voice.tsx";

export function FoundationsPage() {
  return (
    <>
      <Positioning />
      <Identity />
      <Colors />
      <Typography />
      <Shape />
      <Agents />
      <Voice />
    </>
  );
}
