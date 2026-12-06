"use client";

import Link from "next/link";
import { ArrowRight, FileSearch, RefreshCw, Sparkles } from "lucide-react";
import { AnalyzeResumeButton } from "@/components/ui/resumeModal/analyze-resume-button";
import { useAnalysis } from "@/context/AnalysisContext";

export function EmptyState() {
  const { loadSample } = useAnalysis();

  return (
    <main
      id="main-content"
      className="mx-auto flex max-w-[1240px] flex-col px-5 py-16 md:px-8 md:py-24"
    >
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
            Readout / empty
          </p>
          <h1 className="mt-4 font-display text-5xl leading-[0.92] tracking-tight text-ink md:text-7xl">
            No readout
            <br />
            <em>yet.</em>
          </h1>
          <p className="mt-6 max-w-md text-sm leading-relaxed text-muted md:text-base">
            Reports live in this browser, not on a server. Upload a resume to
            create the first one, or open the specimen to see exactly what the
            analyzer returns.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <AnalyzeResumeButton />
            <button
              type="button"
              onClick={loadSample}
              className="inline-flex h-12 items-center justify-center gap-3 border border-hairline bg-surface px-6 text-sm font-semibold text-ink transition-colors hover:border-ink"
            >
              <Sparkles className="h-4 w-4" aria-hidden />
              Open the sample audit
            </button>
          </div>

          <p className="mt-4 max-w-md text-[11px] leading-relaxed text-muted">
            The sample is illustrative. Running a real analysis requires a
            text-based PDF or DOCX up to 5 MB.
          </p>
        </div>

        <aside className="lg:col-span-5 lg:border-l lg:border-hairline lg:pl-10">
          <div className="border border-hairline bg-surface p-6">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center border border-hairline">
                <FileSearch className="h-4 w-4 text-ink" aria-hidden />
              </span>
              <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
                What you get
              </p>
            </div>
            <ol className="mt-5 space-y-4">
              {[
                ["01", "A composite score with five weighted dimensions."],
                ["02", "Evidence quotes, prioritized gaps, and ATS fixes."],
                ["03", "Three to six rewrites that preserve your facts."],
              ].map(([index, copy]) => (
                <li key={index} className="flex gap-3">
                  <span className="font-mono text-[9px] text-accent-strong">
                    {index}
                  </span>
                  <span className="text-[13px] leading-relaxed text-ink">
                    {copy}
                  </span>
                </li>
              ))}
            </ol>
          </div>

          <Link
            href="/#method"
            className="mt-4 inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.14em] text-muted transition-colors hover:text-ink"
          >
            How the pipeline works
            <ArrowRight className="h-3 w-3" aria-hidden />
          </Link>
        </aside>
      </div>
    </main>
  );
}

export function StorageErrorState() {
  const { retry } = useAnalysis();

  return (
    <main
      id="main-content"
      className="mx-auto max-w-[760px] px-5 py-20 md:px-8 md:py-28"
    >
      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-danger-strong">
        Storage error
      </p>
      <h1 className="mt-4 font-display text-4xl leading-[0.95] tracking-tight text-ink md:text-6xl">
        This browser is blocking local storage.
      </h1>
      <p className="mt-5 text-sm leading-relaxed text-muted md:text-base">
        Shortlist keeps reports in localStorage, so private browsing or a
        strict privacy setting can stop history from loading. You can still run
        a new analysis; the report will stay in memory for this visit only.
      </p>

      <div className="mt-8 flex flex-wrap gap-3">
        <AnalyzeResumeButton />
        <button
          type="button"
          onClick={retry}
          className="inline-flex h-12 items-center gap-2 border border-hairline bg-surface px-5 text-sm font-semibold text-ink transition-colors hover:border-ink"
        >
          <RefreshCw className="h-4 w-4" aria-hidden />
          Retry storage
        </button>
      </div>

      <p className="mt-6 border-t border-hairline pt-4 font-mono text-[9px] uppercase leading-relaxed tracking-[0.14em] text-muted">
        Nothing is sent to a server when history loads.
      </p>
    </main>
  );
}

export function ResultsSkeleton() {
  return (
    <main
      id="main-content"
      aria-busy="true"
      aria-label="Loading report"
      className="mx-auto max-w-[1240px] px-5 py-10 md:px-8"
    >
      <div className="animate-pulse motion-reduce:animate-none">
        <div className="h-3 w-48 bg-hairline" />
        <div className="mt-4 h-12 w-2/3 bg-hairline/80 md:h-16" />
        <div className="mt-4 h-3 w-72 bg-hairline" />
        <div className="mt-8 h-64 w-full border border-hairline bg-surface" />
        <div className="mt-3 h-24 w-full border border-hairline bg-surface" />
        <div className="mt-3 grid gap-3 md:grid-cols-2">
          <div className="h-56 border border-hairline bg-surface" />
          <div className="h-56 border border-hairline bg-surface" />
        </div>
      </div>
      <p className="sr-only">Loading your saved report.</p>
    </main>
  );
}
