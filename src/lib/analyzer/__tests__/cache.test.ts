import { describe, expect, it } from "vitest";
import {
  LruCache,
  SlidingWindowRateLimiter,
  hashAnalysisKey,
} from "@/lib/analyzer/cache";
import type { AnalyzeInput } from "@/lib/analyzer/types";

function makeInput(overrides: Partial<AnalyzeInput> = {}): AnalyzeInput {
  return {
    role: "Senior Software Engineer",
    experience: "7 years",
    domain: "SaaS",
    targetCompany: "Linear",
    jobDescription: "TypeScript and Node.js",
    file: {
      bytes: new Uint8Array([1, 2, 3, 4]),
      fileName: "resume.pdf",
      mimeType: "application/pdf",
      fileType: "pdf",
      size: 4,
    },
    ...overrides,
  };
}

describe("LRU cache", () => {
  it("expires entries after the TTL", () => {
    let now = 1_000;
    const cache = new LruCache<string>(10, 5_000, () => now);

    cache.set("a", "alpha");
    expect(cache.get("a")).toBe("alpha");

    now += 5_001;
    expect(cache.get("a")).toBeUndefined();
    expect(cache.size).toBe(0);
  });

  it("evicts the least recently used entry", () => {
    const cache = new LruCache<number>(2, 60_000, () => 0);

    cache.set("a", 1);
    cache.set("b", 2);
    cache.get("a");
    cache.set("c", 3);

    expect(cache.get("a")).toBe(1);
    expect(cache.get("b")).toBeUndefined();
    expect(cache.get("c")).toBe(3);
  });
});

describe("sliding window rate limiter", () => {
  it("blocks after the request budget and recovers after the window", () => {
    let now = 10_000;
    const limiter = new SlidingWindowRateLimiter(2, 1_000, () => now);
    const key = "203.0.113.4";

    expect(limiter.check(key).allowed).toBe(true);
    expect(limiter.check(key).allowed).toBe(true);

    const blocked = limiter.check(key);
    expect(blocked.allowed).toBe(false);
    expect(blocked.retryAfterSeconds).toBeGreaterThan(0);

    now += 1_001;
    expect(limiter.check(key).allowed).toBe(true);
  });

  it("tracks clients independently", () => {
    const limiter = new SlidingWindowRateLimiter(1, 1_000, () => 0);

    expect(limiter.check("a").allowed).toBe(true);
    expect(limiter.check("a").allowed).toBe(false);
    expect(limiter.check("b").allowed).toBe(true);
  });
});

describe("analysis cache key", () => {
  it("ignores the uploaded file name but respects content and fields", () => {
    const first = makeInput();
    const renamed = makeInput({
      file: { ...first.file, fileName: "other-name.pdf" },
    });
    const otherRole = makeInput({ role: "Data Analyst" });

    expect(hashAnalysisKey(first)).toBe(hashAnalysisKey(renamed));
    expect(hashAnalysisKey(first)).not.toBe(hashAnalysisKey(otherRole));
  });
});
