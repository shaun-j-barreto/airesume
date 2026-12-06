import { describe, expect, it } from "vitest";
import { analysisPayloadSchema } from "@/lib/analyzer/schema";
import { SAMPLE_ANALYSIS } from "@/lib/client/sample-analysis";
import type { AnalysisPayload } from "@/lib/analyzer/types";

function validPayload(): AnalysisPayload {
  return structuredClone(SAMPLE_ANALYSIS.analysis);
}

describe("analysis payload schema", () => {
  it("accepts the specimen payload", () => {
    const result = analysisPayloadSchema.safeParse(validPayload());
    expect(result.success).toBe(true);
  });

  it("normalizes skill distribution aliases", () => {
    const payload = validPayload();
    const renamed = {
      ...payload,
      skillDistribution: [
        { name: "technical skills", value: 60 },
        { name: "soft skills", value: 20 },
        { name: "industry knowledge", value: 15 },
        { name: "certificates", value: 5 },
      ],
    };

    const result = analysisPayloadSchema.safeParse(renamed);
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.skillDistribution.map((item) => item.name)).toEqual([
        "Technical",
        "Soft",
        "Domain",
        "Certifications",
      ]);
    }
  });

  it("accepts a null JD matrix when no description is provided", () => {
    const payload = validPayload();
    const result = analysisPayloadSchema.safeParse({
      ...payload,
      jdKeywordMatrix: null,
    });
    expect(result.success).toBe(true);
    if (result.success) expect(result.data.jdKeywordMatrix).toBeNull();
  });

  it("rejects an unknown impact level", () => {
    const payload = validPayload();
    const result = analysisPayloadSchema.safeParse({
      ...payload,
      missing: payload.missing.map((gap, index) =>
        index === 0 ? { ...gap, impact: "urgent" } : gap,
      ),
    });
    expect(result.success).toBe(false);
  });

  it("rejects an undersized rewrite list and oversized strengths", () => {
    const payload = validPayload();

    expect(
      analysisPayloadSchema.safeParse({
        ...payload,
        bulletRewrites: payload.bulletRewrites.slice(0, 2),
      }).success,
    ).toBe(false);

    expect(
      analysisPayloadSchema.safeParse({
        ...payload,
        strengths: [
          ...payload.strengths,
          ...payload.strengths,
          ...payload.strengths,
        ],
      }).success,
    ).toBe(false);
  });

  it("rejects extra root keys", () => {
    const payload = { ...validPayload(), extra: true };
    expect(analysisPayloadSchema.safeParse(payload).success).toBe(false);
  });
});
