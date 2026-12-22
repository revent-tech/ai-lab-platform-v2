import { expect, it, vi } from "vitest";
import { onTrack, track } from "./events.ts";

it("tells every listener until it stops listening", () => {
  const [first, second] = [vi.fn(), vi.fn()];
  const stop = onTrack(first);
  onTrack(second);
  track("agent_viewed", { agent: "growth-officer" });
  stop();
  track("pricing_viewed", {});
  expect(first.mock.calls).toEqual([["agent_viewed", { agent: "growth-officer" }]]);
  expect(second).toHaveBeenCalledTimes(2);
});
