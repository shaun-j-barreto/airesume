"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowLeftRight } from "lucide-react";
import type { HistoryEntry } from "@/lib/analyzer/types";
import {
  formatDate,
  formatDelta,
  scoreBand,
} from "@/lib/client/format";
import { cn } from "@/lib/utils";

type Better = "higher" | "lower" | "neutral";
type RowFormat = "score" | "percent" | "count";

type Row = {
  label: string;
  a: number | null;
  b: number | null;
  format: RowFormat;
  better: Better;
};

const dimensions = [
  { key: "keywordAlignment", label: "Keyword alignment" },
  { key: "impactQuantification", label: "Impact quantification" },
  { key: "atsHygiene", label: "ATS hygiene" },
  { key: "clarityAndVerbs", label: "Clarity & verbs" },
  { key: "visualScannability", label: "Visual scanability" },
] as const;

function atsFailures(entry: HistoryEntry): number {
  return entry.data.analysis.atsChecklist.filter(
    (item) => item.status === "fail",
  ).length;
}

function coverage(entry: HistoryEntry): number | null {
  const baseline = entry.data.deterministic.jdKeywordBaseline;
  return baseline ? Math.round(baseline.coverage) : null;
}

function buildRows(a: HistoryEntry, b: HistoryEntry): Row[] {
  const rows: Row[] = [
    { label: "Composite score", a: a.data.score, b: b.data.score, format: "score", better: "higher" },
    ...dimensions.map((dimension) => ({
      label: dimension.label,
      a: a.data.analysis.rubricScores[dimension.key],
      b: b.data.analysis.rubricScores[dimension.key],
      format: "score" as const,
      better: "higher" as const,
    })),
    {
      label: "Quantified bullets",
      a: Math.round(a.data.deterministic.quantificationRate),
      b: Math.round(b.data.deterministic.quantificationRate),
      format: "percent",
      better: "higher",
    },
    {
      label: "JD coverage",
      a: coverage(a),
      b: coverage(b),
      format: "percent",
      better: "higher",
    },
    {
      label: "Weak verbs",
      a: a.data.deterministic.weakVerbsFound.length,
      b: b.data.deterministic.weakVerbsFound.length,
      format: "count",
      better: "lower",
    },
    {
      label: "ATS failures",
      a: atsFailures(a),
      b: atsFailures(b),
      format: "count",
      better: "lower",
    },
  ];

  return rows;
}

function deltaTone(delta: number, better: Better): string {
  if (better === "neutral" || delta === 0) return "text-muted";
  const improved = better === "higher" ? delta > 0 : delta < 0;
  return improved ? "text-success-strong" : "text-danger-strong";
}

function displayValue(value: number | null, format: RowFormat): string {
  if (value === null) return "—";
  if (format === "percent") return `${value}%`;
  return String(value);
}

export function CompareView({ entries }: { entries: HistoryEntry[] }) {
  const [leftId, setLeftId] = useState(entries[0]?.id ?? "");
  const [rightId, setRightId] = useState(entries[1]?.id ?? "");

  useEffect(() => {
    if (!entries.some((entry) => entry.id === leftId)) {
      setLeftId(entries[0]?.id ?? "");
    }
    if (!entries.some((entry) => entry.id === rightId)) {
      setRightId(entries[1]?.id ?? "");
    }
  }, [entries, leftId, rightId]);

  const left = entries.find((entry) => entry.id === leftId) ?? entries[0];
  const right = entries.find((entry) => entry.id === rightId) ?? entries[1];

  const rows = useMemo(
    () => (left && right ? buildRows(left, right) : []),
    [left, right],
  );

  function changeLeft(id: string) {
    setLeftId(id);
    if (id === rightId) {
      const fallback = entries.find((entry) => entry.id !== id);
      if (fallback) setRightId(fallback.id);
    }
  }

  function changeRight(id: string) {
    setRightId(id);
    if (id === leftId) {
      const fallback = entries.find((entry) => entry.id !== id);
      if (fallback) setLeftId(fallback.id);
    }
  }

  if (!left || !right) {
    return (
      <div className="border border-hairline bg-surface p-8">
        <p className="font-display text-2xl text-ink">Two reports needed.</p>
        <p className="mt-2 text-sm text-muted">
          Run at least two analyses to compare versions side by side.
        </p>
      </div>
    );
  }

  const delta = right.data.score - left.data.score;
  const leftBand = scoreBand(left.data.score);
  const rightBand = scoreBand(right.data.score);

  return (
    <div>
      <div className="flex items-baseline justify-between gap-4 border-b border-ink pb-3">
        <h1 className="font-display text-3xl leading-none tracking-tight text-ink md:text-4xl">
          Version against version.
        </h1>
        <p className="hidden font-mono text-[9px] uppercase tracking-[0.16em] text-muted sm:block">
          Right minus left
        </p>
      </div>

      <div className="mt-6 grid gap-3 md:grid-cols-2">
        {[
          { entry: left, value: leftId, onChange: changeLeft, tag: "A" },
          { entry: right, value: rightId, onChange: changeRight, tag: "B" },
        ].map(({ entry, value, onChange, tag }) => (
          <div key={tag} className="border border-hairline bg-surface p-5">
            <div className="flex items-center justify-between gap-3">
              <label
                htmlFor={`compare-${tag}`}
                className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted"
              >
                Report {tag}
              </label>
              <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
                {formatDate(entry.savedAt)}
              </span>
            </div>
            <select
              id={`compare-${tag}`}
              value={value}
              onChange={(event) => onChange(event.target.value)}
              className="mt-2 h-9 w-full border border-hairline bg-canvas/40 px-2 text-xs text-ink focus:border-ink"
            >
              {entries.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.label} · {option.data.score}/100
                </option>
              ))}
            </select>
            <div className="mt-4 flex items-end justify-between">
              <p className="font-mono text-5xl leading-none tabular-nums text-ink">
                {entry.data.score}
                <span className="ml-1 text-xs text-muted">/100</span>
              </p>
              <p
                className={cn(
                  "font-mono text-[9px] uppercase tracking-[0.14em]",
                  leftBand.tone === rightBand.tone ? "text-muted" : "text-ink",
                )}
              >
                {tag === "A" ? leftBand.label : rightBand.label}
              </p>
            </div>
            <p className="mt-4 line-clamp-2 border-t border-hairline pt-3 text-[11px] leading-relaxed text-muted">
              {entry.data.analysis.scoreJustification}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-3 border border-hairline bg-surface">
        <div className="flex items-center justify-between border-b border-hairline px-5 py-3">
          <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
            Scorecard delta
          </p>
          <p className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.14em] text-ink">
            <ArrowLeftRight className="h-3 w-3" aria-hidden />
            {formatDelta(Math.round(delta * 10) / 10)} composite
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <caption className="sr-only">
              Metric comparison between report A and report B
            </caption>
            <thead>
              <tr className="border-b border-hairline font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
                <th scope="col" className="px-5 py-2.5 font-normal">
                  Metric
                </th>
                <th scope="col" className="px-4 py-2.5 text-right font-normal">
                  A
                </th>
                <th scope="col" className="px-4 py-2.5 text-right font-normal">
                  B
                </th>
                <th scope="col" className="px-5 py-2.5 text-right font-normal">
                  Delta
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hairline">
              {rows.map((row) => {
                const rowDelta =
                  row.a === null || row.b === null ? null : row.b - row.a;

                return (
                  <tr key={row.label}>
                    <th scope="row" className="px-5 py-2.5 text-[12px] font-normal text-ink">
                      {row.label}
                    </th>
                    <td className="px-4 py-2.5 text-right font-mono text-xs tabular-nums text-muted">
                      {displayValue(row.a, row.format)}
                    </td>
                    <td className="px-4 py-2.5 text-right font-mono text-xs tabular-nums text-ink">
                      {displayValue(row.b, row.format)}
                    </td>
                    <td
                      className={cn(
                        "px-5 py-2.5 text-right font-mono text-xs tabular-nums",
                        rowDelta === null
                          ? "text-muted"
                          : deltaTone(rowDelta, row.better),
                      )}
                    >
                      {rowDelta === null
                        ? "—"
                        : row.format === "percent"
                          ? `${formatDelta(rowDelta)} pts`
                          : formatDelta(rowDelta)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <p className="mt-3 font-mono text-[9px] uppercase leading-relaxed tracking-[0.12em] text-muted">
        Comparisons use derived telemetry only. Ensure both reports target the
        same role before reading the delta.
      </p>
    </div>
  );
}
