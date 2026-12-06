"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { SectionHeading } from "@/components/landing/section-heading";
import { cn } from "@/lib/utils";

const scenarios = [
  {
    id: "software",
    label: "Software",
    role: "Senior Software Engineer · SaaS",
    draft:
      "Worked on backend APIs and fixed bugs to make the app faster for users.",
    rewrite:
      "Rebuilt [N] API endpoints in Node.js, cutting p95 latency by [X%] and reducing error rate by [Y%].",
    changes: [
      "Replaced “worked on” with a scoped engineering verb.",
      "Marks missing counts and percentages as bracketed placeholders.",
      "Names the system, the metric, and the user outcome.",
    ],
  },
  {
    id: "data",
    label: "Data",
    role: "Data Analyst · Fintech",
    draft:
      "Made dashboards and reports for the team when they asked for numbers.",
    rewrite:
      "Shipped [N] self-serve dashboards in [Tool], cutting ad-hoc reporting requests by [X%] for [N] stakeholders.",
    changes: [
      "Turns a support duty into a delivered system.",
      "Adds the audience and the operational outcome.",
      "Keeps every unknown quantity as a placeholder.",
    ],
  },
  {
    id: "product",
    label: "Product",
    role: "Product Manager · Marketplace",
    draft:
      "Talked to users and worked with engineers to launch new features.",
    rewrite:
      "Ran [N] discovery interviews across [N] accounts, translating findings into a roadmap that shipped [N] features and lifted activation by [X%].",
    changes: [
      "Specifies the research method and sample.",
      "Connects discovery to a shipped roadmap.",
      "Leaves activation lift as a placeholder until verified.",
    ],
  },
];

export function RewriteLab() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  function onTabKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const last = scenarios.length - 1;
    let next = active;

    if (event.key === "ArrowRight") next = active === last ? 0 : active + 1;
    else if (event.key === "ArrowLeft") next = active === 0 ? last : active - 1;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = last;
    else return;

    event.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  }

  return (
    <section id="lab" className="border-b border-hairline py-20 md:py-28">
      <div className="mx-auto max-w-[1240px] px-5 md:px-8">
        <SectionHeading
          index="04"
          eyebrow="Rewrite lab"
          title="Stronger bullets, same facts."
          description="Three examples of the rewrite pass. The analyzer never fills a missing metric with an invented number."
        />

        <div
          role="tablist"
          aria-label="Rewrite examples by role"
          onKeyDown={onTabKeyDown}
          className="mt-10 flex flex-wrap gap-2"
        >
          {scenarios.map((scenario, index) => (
            <button
              key={scenario.id}
              ref={(node) => {
                tabRefs.current[index] = node;
              }}
              type="button"
              role="tab"
              id={`lab-tab-${scenario.id}`}
              aria-selected={active === index}
              aria-controls={`lab-panel-${scenario.id}`}
              tabIndex={active === index ? 0 : -1}
              onClick={() => setActive(index)}
              className={cn(
                "h-10 border px-5 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors",
                active === index
                  ? "border-ink bg-ink text-white"
                  : "border-hairline bg-surface text-muted hover:border-ink hover:text-ink",
              )}
            >
              {scenario.label}
            </button>
          ))}
        </div>

        <div className="mt-4">
          {scenarios.map((scenario, index) => (
            <div
              key={scenario.id}
              role="tabpanel"
              id={`lab-panel-${scenario.id}`}
              aria-labelledby={`lab-tab-${scenario.id}`}
              hidden={active !== index}
              className="grid gap-3 lg:grid-cols-2"
            >
              <div className="flex flex-col border border-hairline bg-canvas/50 p-6 md:p-8">
                <div className="flex items-center justify-between">
                  <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-danger-strong">
                    Draft
                  </p>
                  <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
                    {scenario.role}
                  </p>
                </div>
                <p className="mt-6 font-display text-2xl leading-snug text-ink md:text-3xl">
                  “{scenario.draft}”
                </p>
                <p className="mt-auto pt-8 font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
                  Vague scope · weak verb · no outcome
                </p>
              </div>

              <div className="flex flex-col border border-hairline border-l-2 border-l-accent bg-surface p-6 md:p-8">
                <div className="flex items-center justify-between">
                  <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-accent-strong">
                    Rewritten
                  </p>
                  <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
                    XYZ structure
                  </p>
                </div>
                <p className="mt-6 font-display text-2xl leading-snug text-ink md:text-3xl">
                  “{scenario.rewrite}”
                </p>
                <p className="mt-auto pt-8 font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
                  Scoped system · placeholder metric · outcome
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-3 grid gap-6 border border-hairline bg-surface p-6 md:grid-cols-[1fr_280px] md:p-8">
          <div>
            <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted">
              What changed
            </p>
            <ul className="mt-4 space-y-2.5">
              {scenarios[active].changes.map((change, index) => (
                <li
                  key={change}
                  className="flex gap-3 text-sm leading-relaxed text-ink"
                >
                  <span className="font-mono text-[10px] text-accent-strong">
                    0{index + 1}
                  </span>
                  {change}
                </li>
              ))}
            </ul>
          </div>
          <p className="border-t border-hairline pt-5 text-[11px] leading-relaxed text-muted md:border-l md:border-t-0 md:pl-6 md:pt-0">
            Placeholders are intentional. The analyzer preserves the original
            facts and refuses to substitute an invented number for a missing
            one.
          </p>
        </div>
      </div>
    </section>
  );
}
