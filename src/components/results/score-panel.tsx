import {
  RUBRIC_WEIGHTS_WITH_JD,
  RUBRIC_WEIGHTS_WITHOUT_JD,
} from "@/lib/constants";
import type { StoredAnalysis } from "@/lib/analyzer/types";
import { scoreBand } from "@/lib/client/format";
import { cn } from "@/lib/utils";

const dimensions: Array<{
  key: keyof StoredAnalysis["analysis"]["rubricScores"];
  label: string;
}> = [
  { key: "keywordAlignment", label: "Keyword alignment" },
  { key: "impactQuantification", label: "Impact quantification" },
  { key: "atsHygiene", label: "ATS hygiene" },
  { key: "clarityAndVerbs", label: "Clarity & verbs" },
  { key: "visualScannability", label: "Visual scanability" },
];

const toneText = {
  success: "text-success-strong",
  warning: "text-warning-strong",
  danger: "text-danger-strong",
} as const;

const toneDot = {
  success: "bg-success",
  warning: "bg-warning",
  danger: "bg-danger",
} as const;

export function ScorePanel({ data }: { data: StoredAnalysis }) {
  const band = scoreBand(data.score);
  const weights = data.meta.hasJobDescription
    ? RUBRIC_WEIGHTS_WITH_JD
    : RUBRIC_WEIGHTS_WITHOUT_JD;
  const scores = data.analysis.rubricScores;

  return (
    <section
      aria-label="Composite score"
      className="border border-hairline bg-surface"
    >
      <div className="flex items-center justify-between border-b border-hairline px-5 py-3 md:px-8">
        <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
          Composite score
        </p>
        <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
          {data.meta.hasJobDescription
            ? "Weighted with JD"
            : "Weighted without JD"}
        </p>
      </div>

      <div className="grid gap-8 p-5 md:p-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <div className="flex items-end gap-2">
            <p
              className={cn(
                "font-mono text-7xl leading-[0.85] tracking-tight tabular-nums md:text-8xl",
                toneText[band.tone],
              )}
            >
              {data.score}
            </p>
            <p className="pb-1 font-mono text-sm text-muted">/100</p>
          </div>

          <p
            className={cn(
              "mt-4 inline-flex items-center gap-2 border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em]",
              band.tone === "success" && "border-success/40 text-success-strong",
              band.tone === "warning" && "border-warning/40 text-warning-strong",
              band.tone === "danger" && "border-danger/40 text-danger-strong",
            )}
          >
            <span
              className={cn("h-1.5 w-1.5", toneDot[band.tone])}
              aria-hidden
            />
            {band.label}
          </p>

          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
            {band.note}
          </p>

          <div className="mt-6">
            <div className="relative h-2 w-full border border-hairline">
              <div className="absolute inset-0 grid grid-cols-[59fr_20fr_21fr]">
                <span className="bg-danger/15" aria-hidden />
                <span className="border-l border-hairline bg-warning/15" aria-hidden />
                <span className="border-l border-hairline bg-success/15" aria-hidden />
              </div>
              <span
                className="absolute -top-1.5 h-5 w-0.5 bg-ink"
                style={{ left: `calc(${data.score}% - 1px)` }}
                aria-hidden
              />
            </div>
            <div className="relative mt-2 h-3 font-mono text-[9px] uppercase tracking-[0.12em] text-muted">
              <span className="absolute left-0">0</span>
              <span className="absolute left-[59%] -translate-x-1/2">60</span>
              <span className="absolute left-[79%] -translate-x-1/2">80</span>
              <span className="absolute right-0">100</span>
            </div>
          </div>

          <p className="mt-6 border-t border-hairline pt-3 font-mono text-[9px] uppercase leading-relaxed tracking-[0.12em] text-muted">
            Calculated server-side after ATS caps. The model proposes dimension
            scores only.
          </p>
        </div>

        <div className="lg:col-span-8">
          <div className="border-l-2 border-accent pl-4">
            <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
              Why this score
            </p>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink md:text-[15px]">
              {data.analysis.scoreJustification}
            </p>
          </div>

          <dl className="mt-7 space-y-4">
            {dimensions.map((dimension) => {
              const value = scores[dimension.key];
              const weight = weights[dimension.key];

              return (
                <div key={dimension.key}>
                  <div className="flex items-baseline justify-between gap-4">
                    <dt className="text-sm text-ink">{dimension.label}</dt>
                    <dd className="font-mono text-xs tabular-nums text-ink">
                      {value}
                      <span className="ml-2 text-[10px] text-muted">
                        × {Math.round(weight * 100)}%
                      </span>
                    </dd>
                  </div>
                  <div className="mt-1.5 h-1.5 w-full bg-hairline/60">
                    <div
                      className={cn(
                        "h-full",
                        value < 60
                          ? "bg-danger"
                          : value < 80
                            ? "bg-warning"
                            : "bg-ink",
                      )}
                      style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </dl>
        </div>
      </div>
    </section>
  );
}
