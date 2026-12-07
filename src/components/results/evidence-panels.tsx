import type { StoredAnalysis } from "@/lib/analyzer/types";
import { gapImpactTone } from "@/lib/client/format";

export function StrengthsPanel({ data }: { data: StoredAnalysis }) {
  return (
    <section aria-label="Evidence-backed strengths" className="h-full">
      <div className="flex items-baseline justify-between gap-4 border-b border-ink pb-3">
        <h2 className="font-display text-2xl leading-none tracking-tight text-ink md:text-3xl">
          What is working
        </h2>
        <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
          Evidence quoted
        </p>
      </div>

      <ol className="divide-y divide-hairline">
        {data.analysis.strengths.map((strength, index) => (
          <li key={strength.title} className="py-5 first:pt-4">
            <div className="flex gap-4">
              <span className="mt-1 font-mono text-[9px] text-accent-strong">
                0{index + 1}
              </span>
              <div className="min-w-0">
                <h3 className="text-sm font-semibold text-ink">
                  {strength.title}
                </h3>
                <p className="mt-1 text-[13px] leading-relaxed text-muted">
                  {strength.detail}
                </p>
                <blockquote className="mt-3 border-l-2 border-accent/60 pl-3 font-mono text-[11px] leading-relaxed text-ink">
                  “{strength.quote}”
                </blockquote>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function GapsPanel({ data }: { data: StoredAnalysis }) {
  return (
    <section aria-label="Priority gaps" className="h-full">
      <div className="flex items-baseline justify-between gap-4 border-b border-ink pb-3">
        <h2 className="font-display text-2xl leading-none tracking-tight text-ink md:text-3xl">
          Fix first
        </h2>
        <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
          Projected gain
        </p>
      </div>

      <ol className="divide-y divide-hairline">
        {data.analysis.missing.map((gap, index) => (
          <li key={gap.title} className="py-5 first:pt-4">
            <div className="flex items-start justify-between gap-4">
              <div className="flex gap-3">
                <span className="mt-1 font-mono text-[9px] text-muted">
                  0{index + 1}
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-ink">
                    {gap.title}
                  </h3>
                  <p className="mt-1 text-[13px] leading-relaxed text-muted">
                    {gap.detail}
                  </p>
                </div>
              </div>
              <div className="shrink-0 text-right">
                <p className="font-mono text-sm tabular-nums text-ink">
                  +{gap.estimatedGain}
                </p>
                <p
                  className={`mt-1 inline-block border px-1.5 py-0.5 font-mono text-[8px] uppercase tracking-[0.12em] ${gapImpactTone(gap.impact)}`}
                >
                  {gap.impact}
                </p>
              </div>
            </div>
          </li>
        ))}
      </ol>

      <p className="mt-2 border-t border-hairline pt-3 font-mono text-[9px] uppercase leading-relaxed tracking-[0.12em] text-muted">
        Gains are projections, capped by the scoring model. They are not
        promises.
      </p>
    </section>
  );
}
