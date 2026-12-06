import type { Metadata } from "next";
import { ResultsClient } from "@/components/results/results-client";

export const metadata: Metadata = {
  title: "Your readout",
  description:
    "Your resume readout: composite score, evidence-backed strengths, prioritized gaps, ATS fixes, and targeted rewrites. Stored in your browser only.",
  alternates: {
    canonical: "/results",
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function ResultsPage() {
  return <ResultsClient />;
}
