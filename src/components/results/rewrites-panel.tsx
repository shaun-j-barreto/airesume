"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy, TriangleAlert } from "lucide-react";
import type { StoredAnalysis } from "@/lib/analyzer/types";

type CopyState = { index: number; status: "copied" | "error" } | null;

export function RewritesPanel({ data }: { data: StoredAnalysis }) {
  const [copyState, setCopyState] = useState<CopyState>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  async function copyRewrite(index: number, text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopyState({ index, status: "copied" });
    } catch {
      setCopyState({ index, status: "error" });
    }

    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setCopyState(null), 2200);
  }

  return (
    <section aria-label="Bullet rewrites" className="border border-hairline bg-surface">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline px-5 py-3 md:px-8">
        <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
          Targeted rewrites
        </p>
        <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
          Placeholders stay bracketed
        </p>
      </div>

      <div className="divide-y divide-hairline">
        {data.analysis.bulletRewrites.map((rewrite, index) => {
          const state = copyState?.index === index ? copyState.status : null;

          return (
            <article key={`${rewrite.original}-${index}`} className="p-5 md:p-8">
              <div className="grid gap-4 md:grid-cols-2 md:gap-8">
                <div>
                  <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
                    Original
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-muted line-through decoration-hairline">
                    {rewrite.original}
                  </p>
                </div>

                <div className="md:border-l md:border-hairline md:pl-8">
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-accent-strong">
                      Rewritten
                    </p>
                    <button
                      type="button"
                      onClick={() =>
                        void copyRewrite(index, rewrite.rewritten)
                      }
                      aria-label={`Copy rewrite ${index + 1}`}
                      className="inline-flex h-7 items-center gap-1.5 border border-hairline bg-surface px-2 font-mono text-[9px] uppercase tracking-[0.12em] text-muted transition-colors hover:border-ink hover:text-ink"
                    >
                      {state === "copied" ? (
                        <Check className="h-3 w-3 text-success-strong" aria-hidden />
                      ) : state === "error" ? (
                        <TriangleAlert
                          className="h-3 w-3 text-danger-strong"
                          aria-hidden
                        />
                      ) : (
                        <Copy className="h-3 w-3" aria-hidden />
                      )}
                      {state === "copied"
                        ? "Copied"
                        : state === "error"
                          ? "Failed"
                          : "Copy"}
                    </button>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-ink">
                    {rewrite.rewritten}
                  </p>
                  <p className="mt-2 text-[11px] leading-relaxed text-muted">
                    {rewrite.rationale}
                  </p>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <p aria-live="polite" className="sr-only">
        {copyState?.status === "copied"
          ? "Rewrite copied to clipboard."
          : copyState?.status === "error"
            ? "Copy failed. Select the text manually."
            : ""}
      </p>
    </section>
  );
}
