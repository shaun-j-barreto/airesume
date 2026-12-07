"use client";

import dynamic from "next/dynamic";
import type { StoredAnalysis } from "@/lib/analyzer/types";

const SkillDistributionChart = dynamic(
  () =>
    import("@/components/results/skill-distribution-chart").then(
      (module) => module.SkillDistributionChart,
    ),
  {
    ssr: false,
    loading: () => (
      <div
        aria-hidden
        className="h-44 w-full animate-pulse motion-reduce:animate-none border border-hairline bg-canvas/60"
      />
    ),
  },
);

const legendTone = ["bg-ink", "bg-accent", "bg-warning", "bg-[#8A8678]"];

export function SkillsPanel({ data }: { data: StoredAnalysis }) {
  const skills = data.analysis.skillsAnalysis;
  const distribution = data.analysis.skillDistribution;

  return (
    <section aria-label="Skills evidence" className="border border-hairline bg-surface">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline px-5 py-3 md:px-8">
        <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
          Skill evidence
        </p>
        <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
          Quotes from your document
        </p>
      </div>

      <div className="grid lg:grid-cols-12">
        <div className="p-5 md:p-8 lg:col-span-7">
          <ul className="space-y-4">
            {skills.map((skill) => (
              <li key={skill.skill}>
                <div className="flex items-baseline justify-between gap-4">
                  <p className="text-sm text-ink">{skill.skill}</p>
                  <p className="font-mono text-xs tabular-nums text-ink">
                    {skill.evidenceScore}
                  </p>
                </div>
                <div className="mt-1.5 h-1.5 w-full bg-hairline/60">
                  <div
                    className="h-full bg-ink"
                    style={{
                      width: `${Math.min(100, Math.max(0, skill.evidenceScore))}%`,
                    }}
                  />
                </div>
                <p className="mt-1.5 font-mono text-[10px] leading-relaxed text-muted">
                  “{skill.evidenceQuote}”
                </p>
              </li>
            ))}
          </ul>
        </div>

        <div className="border-t border-hairline p-5 md:p-8 lg:col-span-5 lg:border-l lg:border-t-0">
          <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
            Profile distribution
          </p>

          <div className="mt-2">
            <SkillDistributionChart data={distribution} />
          </div>

          <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 border-t border-hairline pt-4">
            {distribution.map((item, index) => (
              <div key={item.name} className="flex items-center gap-2">
                <span
                  className={`h-1.5 w-1.5 shrink-0 ${legendTone[index % legendTone.length]}`}
                  aria-hidden
                />
                <dt className="truncate text-[11px] text-muted">{item.name}</dt>
                <dd className="ml-auto font-mono text-[11px] tabular-nums text-ink">
                  {item.value}%
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
