import type { StoredAnalysis } from "@/lib/analyzer/types";

export function SkimPanel({ data }: { data: StoredAnalysis }) {
  const { recruiterSixSecondSkim } = data.analysis;

  return (
    <section
      aria-label="Recruiter six-second skim"
      className="border border-hairline bg-surface"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline px-5 py-3 md:px-8">
        <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
          Recruiter six-second skim
        </p>
        <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-ink">
          Inferred level · {recruiterSixSecondSkim.inferredLevel}
        </p>
      </div>

      <div className="grid gap-8 p-5 md:grid-cols-2 md:p-8">
        <div>
          <p className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-success-strong">
            <span className="h-1.5 w-1.5 bg-success" aria-hidden />
            Signals that land
          </p>
          <ol className="mt-3 space-y-3 border-t border-hairline pt-4">
            {recruiterSixSecondSkim.topSignals.map((signal, index) => (
              <li key={`${signal}-${index}`} className="flex gap-3">
                <span className="font-mono text-[9px] text-muted">
                  0{index + 1}
                </span>
                <span className="text-sm leading-relaxed text-ink">
                  {signal}
                </span>
              </li>
            ))}
          </ol>
        </div>

        <div className="md:border-l md:border-hairline md:pl-8">
          <p className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-danger-strong">
            <span className="h-1.5 w-1.5 bg-danger" aria-hidden />
            Friction in the first pass
          </p>
          <ul className="mt-3 space-y-3 border-t border-hairline pt-4">
            {recruiterSixSecondSkim.scanFriction.map((item, index) => (
              <li key={`${item}-${index}`} className="flex gap-3">
                <span
                  className="font-mono text-[10px] text-danger-strong"
                  aria-hidden
                >
                  −
                </span>
                <span className="text-sm leading-relaxed text-ink">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
