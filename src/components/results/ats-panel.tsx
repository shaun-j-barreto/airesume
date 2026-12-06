import { CircleCheck, CircleX, TriangleAlert } from "lucide-react";
import type { StoredAnalysis } from "@/lib/analyzer/types";

const statusMeta = {
  pass: {
    icon: CircleCheck,
    label: "Pass",
    className: "text-success-strong",
  },
  warn: {
    icon: TriangleAlert,
    label: "Warn",
    className: "text-warning-strong",
  },
  fail: {
    icon: CircleX,
    label: "Fail",
    className: "text-danger-strong",
  },
} as const;

export function AtsPanel({ data }: { data: StoredAnalysis }) {
  const items = data.analysis.atsChecklist;
  const counts = {
    pass: items.filter((item) => item.status === "pass").length,
    warn: items.filter((item) => item.status === "warn").length,
    fail: items.filter((item) => item.status === "fail").length,
  };

  return (
    <section aria-label="ATS checklist" className="border border-hairline bg-surface">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline px-5 py-3">
        <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
          ATS checklist
        </p>
        <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
          <span className="text-success-strong">{counts.pass} pass</span>
          {" · "}
          <span className="text-warning-strong">{counts.warn} warn</span>
          {" · "}
          <span className="text-danger-strong">{counts.fail} fail</span>
        </p>
      </div>

      <ul className="divide-y divide-hairline">
        {items.map((item, index) => {
          const meta = statusMeta[item.status];
          const Icon = meta.icon;

          return (
            <li
              key={`${item.item}-${index}`}
              className="flex items-start gap-3 px-5 py-3.5"
            >
              <Icon
                className={`mt-0.5 h-4 w-4 shrink-0 ${meta.className}`}
                aria-hidden
              />
              <div className="min-w-0">
                <p className="text-[13px] leading-relaxed text-ink">
                  {item.item}
                  <span className="sr-only"> — {meta.label}</span>
                </p>
                {item.fix ? (
                  <p className="mt-1 text-[11px] leading-relaxed text-muted">
                    Fix · {item.fix}
                  </p>
                ) : null}
              </div>
              <span
                className={`ml-auto shrink-0 font-mono text-[8px] uppercase tracking-[0.12em] ${meta.className}`}
                aria-hidden
              >
                {meta.label}
              </span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
