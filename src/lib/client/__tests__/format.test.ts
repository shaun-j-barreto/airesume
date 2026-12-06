import { describe, expect, it } from "vitest";
import {
  formatDelta,
  formatShortDate,
  gapImpactTone,
  retryCopy,
  scoreBand,
} from "@/lib/client/format";

describe("score bands", () => {
  it("maps thresholds to labels and tones", () => {
    expect(scoreBand(59)).toMatchObject({ label: "Needs work", tone: "danger" });
    expect(scoreBand(60)).toMatchObject({ label: "Competitive", tone: "warning" });
    expect(scoreBand(79)).toMatchObject({ label: "Competitive", tone: "warning" });
    expect(scoreBand(80)).toMatchObject({ label: "Strong", tone: "success" });
    expect(scoreBand(100)).toMatchObject({ label: "Strong", tone: "success" });
  });
});

describe("formatting helpers", () => {
  it("formats signed deltas", () => {
    expect(formatDelta(4)).toBe("+4");
    expect(formatDelta(-3)).toBe("-3");
    expect(formatDelta(0)).toBe("±0");
  });

  it("formats retry copy at minute granularity", () => {
    expect(retryCopy(undefined)).toBeNull();
    expect(retryCopy(0)).toBeNull();
    expect(retryCopy(30)).toContain("minute");
    expect(retryCopy(300)).toContain("5 minutes");
  });

  it("formats short dates and falls back for invalid values", () => {
    expect(formatShortDate("2026-01-12T09:30:00.000Z")).toMatch(/Jan/);
    expect(formatShortDate("not-a-date")).toBe("—");
  });

  it("tones gap impact badges", () => {
    expect(gapImpactTone("high")).toContain("danger");
    expect(gapImpactTone("medium")).toContain("warning");
    expect(gapImpactTone("low")).toContain("hairline");
  });
});
