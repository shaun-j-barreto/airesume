import { describe, expect, it } from "vitest";
import {
  computeContactChecks,
  computeDeterministic,
  computeJdKeywordBaseline,
  computeQuantificationRate,
  computeSectionChecks,
  countWords,
  extractBullets,
  findCliches,
  findRepeatedStarterVerbs,
  findWeakVerbs,
} from "@/lib/analyzer/deterministic";

const resume = `Jordan Lee
jordan.lee@example.com · +1 415 555 0134
linkedin.com/in/jordanlee · github.com/jordanlee

EXPERIENCE
Senior Software Engineer, Northwind
• Led migration of the billing platform to TypeScript services, cutting p95 latency 38% for 2.4M users.
• Mentored 6 engineers across 3 teams and reduced escaped defects 27%.
• Responsible for the billing dashboard.
• Worked on the billing dashboard with product and design.

EDUCATION
BSc Computer Science, UC Berkeley

SKILLS
TypeScript, Node.js, React, PostgreSQL, AWS`;

describe("deterministic telemetry", () => {
  it("detects contact channels and missing GitHub", () => {
    expect(computeContactChecks(resume)).toEqual({
      hasEmail: true,
      hasPhone: true,
      hasLinkedIn: true,
      hasGitHub: true,
    });

    expect(
      computeContactChecks("jordan.lee@example.com · +1 415 555 0134"),
    ).toEqual({
      hasEmail: true,
      hasPhone: true,
      hasLinkedIn: false,
      hasGitHub: false,
    });
  });

  it("detects standard section headings", () => {
    expect(computeSectionChecks(resume)).toEqual({
      hasExperience: true,
      hasEducation: true,
      hasSkills: true,
      hasProjects: false,
    });
  });

  it("extracts explicit bullets and computes quantification", () => {
    const bullets = extractBullets(resume);
    expect(bullets).toHaveLength(4);
    expect(bullets[0]).toContain("p95 latency 38%");
    expect(computeQuantificationRate(bullets)).toBe(50);
    expect(computeQuantificationRate([])).toBe(0);
  });

  it("flags weak verbs, clichés, and repeated starters", () => {
    const text = `${resume}\nWe are a team player.`;
    expect(findWeakVerbs(text)).toEqual(["responsible for", "worked on"]);
    expect(findCliches(text)).toEqual(["team player"]);

    expect(
      findRepeatedStarterVerbs([
        "Led migration",
        "Led reviews",
        "Led hiring",
        "Built tooling",
      ]),
    ).toEqual([{ verb: "led", count: 3 }]);
  });

  it("computes JD token overlap on a 0 to 100 scale", () => {
    const baseline = computeJdKeywordBaseline(
      resume,
      "TypeScript Node.js Kubernetes GraphQL OpenTelemetry",
    );

    expect(baseline).not.toBeNull();
    expect(baseline?.tokens).toContain("typescript");
    expect(baseline?.missingTokens).toContain("kubernetes");
    expect(baseline?.coverage).toBeGreaterThan(0);
    expect(baseline?.coverage).toBeLessThanOrEqual(100);
    expect(computeJdKeywordBaseline(resume, "  ")).toBeNull();
  });

  it("counts words with an empty input guard", () => {
    expect(countWords("  ")).toBe(0);
    expect(countWords("one two three")).toBe(3);
  });

  it("assembles the full telemetry payload", () => {
    const telemetry = computeDeterministic({
      text: resume,
      pageCount: 1,
      jobDescription: "",
    });

    expect(telemetry.bulletCount).toBe(4);
    expect(telemetry.quantificationRate).toBe(50);
    expect(telemetry.jdKeywordBaseline).toBeNull();
    expect(telemetry.pageCountEstimate).toBe(1);
    expect(telemetry.weakVerbsFound).toContain("responsible for");
  });
});
