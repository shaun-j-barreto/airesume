const annotations = [
  {
    tag: "Quant",
    text: "38% latency is a real number. Kept as evidence.",
  },
  {
    tag: "Verb",
    text: "“Responsible for” is a weak opener. Flagged.",
  },
  {
    tag: "Layout",
    text: "Single column, parseable hierarchy.",
  },
];

const rubric = [
  { label: "Impact", value: 72 },
  { label: "Keywords", value: 84 },
  { label: "ATS hygiene", value: 91 },
  { label: "Clarity", value: 66 },
  { label: "Scanability", value: 80 },
];

export function ResumeXray() {
  return (
    <figure className="lg:mt-2">
      <div className="mb-2 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
        <span>Fig. 01 — Live readout</span>
        <span className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 bg-success" aria-hidden />
          Specimen
        </span>
      </div>

      <div className="border border-hairline bg-surface paper-shadow">
        <div className="flex items-start justify-between border-b border-hairline px-5 py-4">
          <div>
            <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted">
              Candidate
            </p>
            <p className="mt-1 font-display text-xl leading-none">Jordan Lee</p>
            <p className="mt-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
              Senior software engineer
            </p>
          </div>
          <div className="text-right">
            <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted">
              Composite
            </p>
            <p className="mt-1 font-mono text-3xl leading-none tracking-tight tabular-nums">
              78
              <span className="text-sm text-muted">/100</span>
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 border-b border-hairline sm:grid-cols-[1fr_106px]">
          <div className="relative overflow-hidden bg-[#fcfbf8] px-5 py-4">
            <span
              aria-hidden
              className="scan-line absolute left-0 right-0 top-0 h-px bg-accent/70"
            >
              <span className="absolute -left-0.5 top-1/2 h-1.5 w-1.5 -translate-y-1/2 bg-accent" />
            </span>

            <p className="font-display text-lg leading-none">Jordan Lee</p>
            <p className="mt-1.5 truncate font-mono text-[8px] uppercase tracking-[0.12em] text-muted">
              jordan.lee@example.com · +1 415 555 0134 · linkedin.com/in/jordanlee
            </p>

            <div className="mt-4 border-t border-hairline pt-3">
              <p className="font-mono text-[8px] uppercase tracking-[0.18em] text-muted">
                Experience
              </p>
              <p className="mt-1.5 text-[11px] font-semibold">
                Acme Corp · 2021—2024
              </p>
              <ul className="mt-2 space-y-1.5 text-[10px] leading-relaxed text-ink/80">
                <li className="flex gap-1.5">
                  <span className="mt-[0.45em] h-1 w-1 shrink-0 bg-ink/40" aria-hidden />
                  <span>
                    Led billing migration to TypeScript, cutting p95 latency by{" "}
                    <mark className="bg-accent/10 px-0.5 text-ink">38%</mark> for{" "}
                    <mark className="bg-accent/10 px-0.5 text-ink">2.4M</mark>{" "}
                    users.
                  </span>
                </li>
                <li className="flex gap-1.5">
                  <span className="mt-[0.45em] h-1 w-1 shrink-0 bg-ink/40" aria-hidden />
                  <span>
                    <span className="underline decoration-danger/50 decoration-wavy underline-offset-2">
                      Responsible for
                    </span>{" "}
                    CI pipeline maintenance and release coordination.
                  </span>
                </li>
                <li className="flex gap-1.5">
                  <span className="mt-[0.45em] h-1 w-1 shrink-0 bg-ink/40" aria-hidden />
                  <span>
                    Built React dashboard used by{" "}
                    <mark className="bg-accent/10 px-0.5 text-ink">3,200</mark>{" "}
                    customers.
                  </span>
                </li>
              </ul>
            </div>
          </div>

          <div className="hidden border-l border-hairline sm:block">
            {annotations.map((annotation) => (
              <div
                key={annotation.tag}
                className="border-b border-hairline p-3 last:border-b-0"
              >
                <p className="font-mono text-[8px] uppercase tracking-[0.18em] text-accent-strong">
                  {annotation.tag}
                </p>
                <p className="mt-1.5 text-[9px] leading-snug text-muted">
                  {annotation.text}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="px-5 py-4">
          <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
            <span>Rubric</span>
            <span>Score</span>
          </div>
          <dl className="mt-3 space-y-2.5">
            {rubric.map((item) => (
              <div key={item.label} className="flex items-center gap-3">
                <dt className="w-24 shrink-0 text-[10px] text-muted">
                  {item.label}
                </dt>
                <dd className="flex flex-1 items-center gap-3">
                  <span className="relative h-1 flex-1 bg-hairline/70">
                    <span
                      className={
                        item.label === "Clarity"
                          ? "absolute inset-y-0 left-0 bg-accent"
                          : "absolute inset-y-0 left-0 bg-ink"
                      }
                      style={{ width: `${item.value}%` }}
                    />
                  </span>
                  <span className="w-7 text-right font-mono text-[10px] tabular-nums">
                    {item.value}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <figcaption className="mt-2 font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
        Illustrative readout. Not a real candidate.
      </figcaption>
    </figure>
  );
}
