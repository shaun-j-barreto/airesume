import type { StoredAnalysis } from "@/lib/analyzer/types";

export function TelemetryStrip({ data }: { data: StoredAnalysis }) {
  const { deterministic } = data;
  const coverage = deterministic.jdKeywordBaseline?.coverage;

  const stats = [
    { label: "Words", value: deterministic.wordCount.toLocaleString("en-US") },
    {
      label: "Pages",
      value: deterministic.pageCountEstimate.toLocaleString("en-US"),
      hint: "estimated",
    },
    { label: "Bullets", value: deterministic.bulletCount.toLocaleString("en-US") },
    {
      label: "Quantified",
      value: `${Math.round(deterministic.quantificationRate)}%`,
      hint: "of bullets",
    },
    {
      label: "Weak verbs",
      value: String(deterministic.weakVerbsFound.length),
      hint: "detected",
    },
    {
      label: "JD coverage",
      value:
        coverage === undefined || coverage === null
          ? "—"
          : `${Math.round(coverage)}%`,
      hint: coverage === undefined || coverage === null ? "no JD" : "token overlap",
    },
  ];

  const repeated = deterministic.repeatedStarterVerbs
    .slice(0, 3)
    .map((item) => `${item.verb} ×${item.count}`);

  const flags = [
    ...deterministic.weakVerbsFound.slice(0, 4).map((verb) => `“${verb}”`),
    ...deterministic.clichesFound.slice(0, 2).map((cliche) => `cliché: ${cliche}`),
    ...repeated,
  ];

  return (
    <section
      aria-label="Deterministic telemetry"
      className="border border-hairline bg-surface"
    >
      <div className="flex items-center justify-between border-b border-hairline px-5 py-3 md:px-8">
        <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
          Deterministic telemetry
        </p>
        <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
          Computed in code
        </p>
      </div>

      <dl className="grid grid-cols-2 divide-x divide-hairline border-b border-hairline sm:grid-cols-3 lg:grid-cols-6">
        {stats.map((stat) => (
          <div key={stat.label} className="px-4 py-4 md:px-5">
            <dt className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
              {stat.label}
            </dt>
            <dd className="mt-1.5 flex items-baseline gap-1.5 font-mono text-xl tabular-nums text-ink">
              {stat.value}
              {stat.hint ? (
                <span className="font-sans text-[9px] font-normal uppercase tracking-[0.08em] text-muted">
                  {stat.hint}
                </span>
              ) : null}
            </dd>
          </div>
        ))}
      </dl>

      <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 px-5 py-3 md:px-8">
        <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
          Flags
        </span>
        {flags.length > 0 ? (
          <ul className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
            {flags.map((flag, index) => (
              <li key={`${flag}-${index}`} className="text-[11px] text-muted">
                {index > 0 ? (
                  <span aria-hidden className="mr-3 text-hairline">
                    /
                  </span>
                ) : null}
                {flag}
              </li>
            ))}
          </ul>
        ) : (
          <span className="text-[11px] text-muted">
            No weak verbs or clichés detected.
          </span>
        )}
      </div>
    </section>
  );
}
