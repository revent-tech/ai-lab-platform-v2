import { expect, it, vi } from "vitest";
import { onReplayLink, setReplayLink } from "./replay-link.ts";

it("passes on the link whether it comes before or after the listener", () => {
  const early = vi.fn();
  onReplayLink(early);
  expect(early).not.toHaveBeenCalled();
  setReplayLink("https://eu.posthog.com/replay/1");
  expect(early).toHaveBeenCalledWith("https://eu.posthog.com/replay/1");

  const late = vi.fn();
  onReplayLink(late);
  expect(late).toHaveBeenCalledWith("https://eu.posthog.com/replay/1");
});
