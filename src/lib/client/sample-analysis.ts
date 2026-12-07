import type { AnalyzeResponse } from "@/lib/analyzer/types";

/**
 * Illustrative report used by "Open the sample audit". It mirrors the same
 * response contract as a live analysis; no uploaded text is stored.
 */
export const SAMPLE_ANALYSIS: AnalyzeResponse = {
  meta: {
    role: "Senior Software Engineer",
    experience: "7 years",
    domain: "SaaS",
    targetCompany: "Linear",
    hasJobDescription: true,
    fileName: "jordan-lee-resume.pdf",
    fileType: "pdf",
    analyzedAt: "2026-01-12T09:30:00.000Z",
    cached: false,
  },
  deterministic: {
    wordCount: 486,
    pageCountEstimate: 2,
    bulletCount: 16,
    avgBulletWordLength: 19.2,
    contactChecks: {
      hasEmail: true,
      hasPhone: true,
      hasLinkedIn: true,
      hasGitHub: false,
    },
    sectionChecks: {
      hasExperience: true,
      hasEducation: true,
      hasSkills: true,
      hasProjects: false,
    },
    quantificationRate: 63,
    weakVerbsFound: ["worked on", "responsible for", "helped with"],
    clichesFound: ["team player"],
    repeatedStarterVerbs: [
      { verb: "Led", count: 3 },
      { verb: "Built", count: 2 },
    ],
    jdKeywordBaseline: {
      tokens: [
        "typescript",
        "node",
        "react",
        "kubernetes",
        "graphql",
        "opentelemetry",
        "prometheus",
        "postgres",
        "aws",
        "terraform",
      ],
      matchedTokens: [
        "typescript",
        "node",
        "react",
        "prometheus",
        "postgres",
        "aws",
      ],
      missingTokens: [
        "kubernetes",
        "graphql",
        "opentelemetry",
        "terraform",
      ],
      overlapCount: 6,
      coverage: 60,
    },
  },
  analysis: {
    rubricScores: {
      keywordAlignment: 82,
      impactQuantification: 72,
      atsHygiene: 90,
      clarityAndVerbs: 64,
      visualScannability: 78,
    },
    scoreJustification:
      "The current role is specific and quantified, so impact and ATS hygiene hold up. Keyword alignment is dragged down by three critical job-description tools that never appear in the document, and clarity loses points for weak openers, one cliché, and a dense education block. Closing the tooling gap and splitting the two longest bullets is the shortest path into the low 80s.",
    recruiterSixSecondSkim: {
      topSignals: [
        "Led a billing migration to TypeScript services",
        "38% p95 latency reduction across 2.4M users",
        "Mentored 6 engineers across 3 teams",
      ],
      scanFriction: [
        "Weak opener: “Responsible for”",
        "Dense education block with no dates",
        "No GitHub link in the header",
      ],
      inferredLevel: "Senior",
    },
    skillsAnalysis: [
      {
        skill: "TypeScript",
        evidenceScore: 92,
        evidenceQuote:
          "Led migration of the billing platform from a Python monolith to TypeScript services",
      },
      {
        skill: "Distributed systems",
        evidenceScore: 88,
        evidenceQuote:
          "cutting p95 latency 38% across 2.4M users",
      },
      {
        skill: "Observability",
        evidenceScore: 86,
        evidenceQuote:
          "Built a Prometheus-based observability pipeline that cut median incident detection time from 22 to 6 minutes",
      },
      {
        skill: "Mentorship",
        evidenceScore: 81,
        evidenceQuote:
          "Mentored 6 engineers across 3 teams and introduced a review rubric",
      },
      {
        skill: "Billing systems",
        evidenceScore: 84,
        evidenceQuote:
          "Shipped a self-serve usage dashboard used by 1,200 accounts",
      },
      {
        skill: "CI/CD",
        evidenceScore: 63,
        evidenceQuote:
          "Automated release checks for the web platform",
      },
    ],
    skillDistribution: [
      { name: "Technical", value: 58 },
      { name: "Domain", value: 22 },
      { name: "Soft", value: 16 },
      { name: "Certifications", value: 4 },
    ],
    jdKeywordMatrix: {
      matched: [
        "TypeScript",
        "Node.js",
        "React",
        "AWS",
        "PostgreSQL",
        "Prometheus",
      ],
      missingCritical: ["Kubernetes", "GraphQL", "OpenTelemetry"],
      missingNiceToHave: ["Terraform", "Go"],
      semanticMatches: [
        {
          jdTerm: "observability tooling",
          resumeEvidence: "Prometheus-based observability pipeline",
        },
        {
          jdTerm: "mentoring engineers",
          resumeEvidence: "Mentored 6 engineers across 3 teams",
        },
      ],
    },
    strengths: [
      {
        title: "Quantified scale",
        detail:
          "The billing migration pairs a system change with a latency metric and a user count, which survives a six-second skim.",
        quote: "cutting p95 latency 38% across 2.4M users",
      },
      {
        title: "Systems ownership",
        detail:
          "Leading a monolith-to-services migration reads as scope, not task execution, and matches the seniority in the target role.",
        quote:
          "Led migration of the billing platform from a Python monolith to TypeScript services",
      },
      {
        title: "Mentorship signal",
        detail:
          "The mentoring bullet names a count, a span, and an outcome, which is stronger than a generic leadership claim.",
        quote:
          "Mentored 6 engineers across 3 teams and introduced a review rubric that reduced escaped defects 27%",
      },
    ],
    missing: [
      {
        title: "Kubernetes in production",
        detail:
          "The job description lists Kubernetes as a core requirement. The resume mentions Docker but never orchestration or cluster operations.",
        impact: "high",
        estimatedGain: 4,
      },
      {
        title: "GraphQL schema design",
        detail:
          "The JD names GraphQL API ownership; the resume only shows REST endpoints. Add a schema or federation example if you have one.",
        impact: "high",
        estimatedGain: 3,
      },
      {
        title: "OpenTelemetry instrumentation",
        detail:
          "Observability is present through Prometheus, but the JD specifically asks for OpenTelemetry. Name the SDK and the signals you instrumented.",
        impact: "medium",
        estimatedGain: 3,
      },
      {
        title: "Staff-level influence",
        detail:
          "The document shows team mentorship but no org-wide technical direction, design review ownership, or cross-team standards work.",
        impact: "low",
        estimatedGain: 2,
      },
    ],
    bulletRewrites: [
      {
        original:
          "Worked on backend APIs and fixed bugs to make the app faster for users.",
        rewritten:
          "Rebuilt [N] API endpoints in TypeScript, cutting p95 latency by [X%] for [N] daily users.",
        rationale:
          "Replaces a weak opener with a scoped engineering verb and marks the missing counts instead of inventing them.",
      },
      {
        original: "Responsible for the billing dashboard.",
        rewritten:
          "Owned the billing dashboard used by [N] accounts, cutting support tickets [X%] by adding self-serve invoice history.",
        rationale:
          "Turns a duty into ownership plus an operational outcome. The support reduction stays a placeholder until verified.",
      },
      {
        original: "Helped with on-call and incidents.",
        rewritten:
          "Led on-call for [N] services, cutting median detection time from 22 to 6 minutes with Prometheus alerts.",
        rationale:
          "Keeps the real 22-to-6-minute figure and adds the system scope and the mechanism behind the improvement.",
      },
      {
        original: "Worked with product and design on new features.",
        rewritten:
          "Partnered with product and design to ship [N] features, lifting activation [X%] across [N] accounts.",
        rationale:
          "Names the collaborators, the shipped output, and the business metric, with placeholders for the numbers you need to confirm.",
      },
    ],
    atsChecklist: [
      {
        item: "Contact block includes email, phone, and LinkedIn",
        status: "pass",
      },
      {
        item: "Single-column layout parses cleanly",
        status: "pass",
      },
      {
        item: "Standard section headings detected",
        status: "pass",
      },
      {
        item: "Experience listed in reverse chronology",
        status: "pass",
      },
      {
        item: "Text-based file, not an image scan",
        status: "pass",
      },
      {
        item: "GitHub link present in the header",
        status: "fail",
        fix: "Add a github.com profile URL next to LinkedIn.",
      },
      {
        item: "Bullets stay under 30 words",
        status: "warn",
        fix: "Split the two 42-word bullets in the current role.",
      },
      {
        item: "Education block includes dates",
        status: "warn",
        fix: "Add graduation years so the parser can order the section.",
      },
    ],
  },
  score: 78,
};
