import type { StoredAnalysis } from "@/lib/analyzer/types";

const groups = [
  {
    key: "matched",
    label: "Matched",
    tone: "text-success-strong",
    dot: "bg-success",
  },
  {
    key: "missingCritical",
    label: "Missing critical",
    tone: "text-danger-strong",
    dot: "bg-danger",
  },
  {
    key: "missingNiceToHave",
    label: "Nice to have",
    tone: "text-warning-strong",
    dot: "bg-warning",
  },
] as const;

export function KeywordPanel({ data }: { data: StoredAnalysis }) {
  const matrix = data.analysis.jdKeywordMatrix;

  return (
    <section
      aria-label="Job description keyword matrix"
      className="border border-hairline bg-surface"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline px-5 py-3">
        <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
          JD gap matrix
        </p>
        <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
          {matrix ? "Token + semantic" : "No job description"}
        </p>
      </div>

      {!matrix ? (
        <div className="p-5">
          <p className="text-sm leading-relaxed text-muted">
            This analysis ran without a job description, so keyword alignment
            was reweighted instead of compared. Run a new analysis with the
            posting pasted in to unlock the gap matrix.
          </p>
        </div>
      ) : (
        <div className="p-5">
          <div className="space-y-4">
            {groups.map((group) => {
              const terms = matrix[group.key];

              return (
                <div key={group.key}>
                  <p
                    className={`flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.14em] ${group.tone}`}
                  >
                    <span className={`h-1.5 w-1.5 ${group.dot}`} aria-hidden />
                    {group.label}
                  </p>
                  {terms.length > 0 ? (
                    <ul className="mt-2 flex flex-wrap gap-1.5">
                      {terms.map((term) => (
                        <li
                          key={term}
                          className="border border-hairline bg-canvas/60 px-2 py-0.5 font-mono text-[10px] text-ink"
                        >
                          {term}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-1 text-[11px] text-muted">None detected.</p>
                  )}
                </div>
              );
            })}
          </div>

          {matrix.semanticMatches.length > 0 ? (
            <div className="mt-5 border-t border-hairline pt-4">
              <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
                Semantic matches
              </p>
              <ul className="mt-2 space-y-2">
                {matrix.semanticMatches.map((match, index) => (
                  <li
                    key={`${match.jdTerm}-${index}`}
                    className="text-[11px] leading-relaxed text-ink"
                  >
                    <span className="font-mono text-[10px] text-accent-strong">
                      “{match.jdTerm}”
                    </span>{" "}
                    in the JD ↔{" "}
                    <span className="font-mono text-[10px]">
                      “{match.resumeEvidence}”
                    </span>{" "}
                    in the resume.
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      )}
    </section>
  );
}
