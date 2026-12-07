import {
  BarChart3,
  GitCompareArrows,
  TimerReset,
  type LucideIcon,
} from "lucide-react";
import { SectionHeading } from "@/components/landing/section-heading";
import { OpenSampleButton } from "@/components/landing/open-sample-button";

const rubric = [
  { label: "Keyword alignment", value: 82, weight: "30%" },
  { label: "Impact quantification", value: 72, weight: "25%" },
  { label: "ATS hygiene", value: 90, weight: "20%" },
  { label: "Clarity & verbs", value: 64, weight: "15%" },
  { label: "Visual scanability", value: 78, weight: "10%" },
];

const keywordGroups = [
  {
    label: "Matched",
    tone: "text-success-strong",
    dot: "bg-success",
    terms: ["TypeScript", "React", "Node.js", "CI/CD", "AWS", "PostgreSQL"],
  },
  {
    label: "Missing critical",
    tone: "text-danger-strong",
    dot: "bg-danger",
    terms: ["Kubernetes", "GraphQL", "OpenTelemetry"],
  },
  {
    label: "Nice-to-have",
    tone: "text-warning-strong",
    dot: "bg-warning",
    terms: ["Terraform", "Go"],
  },
];

const signals = [
  "Led billing migration to TypeScript",
  "38% p95 latency reduction · 2.4M users",
  "Mentored 6 engineers across 3 teams",
];

const friction = [
  "Weak opener: “Responsible for”",
  "Dense education block",
  "No GitHub link in header",
];

type FigureProps = {
  id: string;
  caption: string;
  icon: LucideIcon;
  children: React.ReactNode;
};

function Figure({ id, caption, icon: Icon, children }: FigureProps) {
  return (
    <article className="flex flex-col border border-hairline bg-surface">
      <div className="flex items-center justify-between border-b border-hairline px-5 py-3">
        <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
          {id}
        </span>
        <Icon className="h-3.5 w-3.5 text-ink/50" strokeWidth={1.5} aria-hidden />
      </div>
      <div className="flex-1 p-5">{children}</div>
      <p className="border-t border-hairline px-5 py-3 font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
        {caption}
      </p>
    </article>
  );
}

export function Specimens() {
  return (
    <section id="specimens" className="border-b border-hairline py-20 md:py-28">
      <div className="mx-auto max-w-[1240px] px-5 md:px-8">
        <SectionHeading
          index="03"
          eyebrow="Specimens"
          title="The report, in three cuts."
          description="Specimen data from the same response contract the analyzer returns. Scores are arithmetic; evidence is quoted."
        />

        <div className="mt-12 grid gap-3 lg:grid-cols-3">
          <Figure
            id="Fig. 03-A — Rubric"
            caption="Weighted readout · composite 78"
            icon={BarChart3}
          >
            <div className="flex items-end justify-between">
              <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
                Dimension
              </p>
              <p className="font-mono text-3xl leading-none tracking-tight tabular-nums">
                78
                <span className="text-sm text-muted">/100</span>
              </p>
            </div>
            <div className="mt-4 flex justify-between font-mono text-[8px] uppercase tracking-[0.12em] text-muted">
              <span>0</span>
              <span>50</span>
              <span>100</span>
            </div>
            <dl className="mt-2 space-y-3 border-t border-hairline pt-3">
              {rubric.map((item) => (
                <div key={item.label}>
                  <div className="flex items-center justify-between gap-3">
                    <dt className="text-[11px] text-ink">{item.label}</dt>
                    <dd className="font-mono text-[10px] tabular-nums text-ink">
                      {item.value}
                      <span className="ml-1.5 text-muted">{item.weight}</span>
                    </dd>
                  </div>
                  <div className="mt-1.5 h-1 bg-hairline/70">
                    <div
                      className={
                        item.value < 70
                          ? "h-full bg-accent"
                          : "h-full bg-ink"
                      }
                      style={{ width: `${item.value}%` }}
                    />
                  </div>
                </div>
              ))}
            </dl>
          </Figure>

          <Figure
            id="Fig. 03-B — Gap matrix"
            caption="JD token overlap + semantic matches"
            icon={GitCompareArrows}
          >
            <div className="space-y-4">
              {keywordGroups.map((group) => (
                <div key={group.label}>
                  <p
                    className={`flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.14em] ${group.tone}`}
                  >
                    <span className={`h-1.5 w-1.5 ${group.dot}`} aria-hidden />
                    {group.label}
                  </p>
                  <ul className="mt-2 flex flex-wrap gap-1.5">
                    {group.terms.map((term) => (
                      <li
                        key={term}
                        className="border border-hairline bg-canvas/60 px-2 py-0.5 font-mono text-[9px] text-ink"
                      >
                        {term}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}

              <div className="border-t border-hairline pt-4">
                <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
                  Semantic match
                </p>
                <p className="mt-2 text-[11px] leading-relaxed text-ink">
                  <span className="font-mono text-[10px] text-accent-strong">
                    “observability”
                  </span>{" "}
                  in the JD ↔{" "}
                  <span className="font-mono text-[10px]">
                    “OpenTelemetry, Prometheus”
                  </span>{" "}
                  in the resume.
                </p>
              </div>
            </div>
          </Figure>

          <Figure
            id="Fig. 03-C — Skim"
            caption="First-pass recruiter readout"
            icon={TimerReset}
          >
            <div className="flex items-center justify-between">
              <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
                Inferred level
              </p>
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink">
                Senior
              </p>
            </div>

            <div className="mt-5">
              <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-success-strong">
                Signals
              </p>
              <ol className="mt-2 space-y-2 border-t border-hairline pt-2">
                {signals.map((signal, index) => (
                  <li key={signal} className="flex gap-3 text-[11px] text-ink">
                    <span className="font-mono text-[9px] text-muted">
                      0{index + 1}
                    </span>
                    {signal}
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-5">
              <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-danger-strong">
                Friction
              </p>
              <ul className="mt-2 space-y-2 border-t border-hairline pt-2">
                {friction.map((item) => (
                  <li key={item} className="flex gap-3 text-[11px] text-ink">
                    <span className="font-mono text-[9px] text-danger-strong" aria-hidden>
                      −
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Figure>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-4">
          <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
            Illustrative data · same response contract
          </p>
          <OpenSampleButton />
        </div>
      </div>
    </section>
  );
}
