import type { MissingGap } from "@/lib/analyzer/types";

export type ScoreBand = {
  label: string;
  tone: "danger" | "warning" | "success";
  note: string;
};

export function scoreBand(score: number): ScoreBand {
  if (score >= 80) {
    return {
      label: "Strong",
      tone: "success",
      note: "Shortlist-ready evidence, with small refinements left.",
    };
  }

  if (score >= 60) {
    return {
      label: "Competitive",
      tone: "warning",
      note: "Solid base. The priority gaps are what separate you from the pile.",
    };
  }

  return {
    label: "Needs work",
    tone: "danger",
    note: "Parsing or evidence problems are likely costing you callbacks.",
  };
}

export function formatDate(iso: string): string {
  const date = new Date(iso);

  if (Number.isNaN(date.getTime())) return "Unknown date";

  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(date);
}

export function formatShortDate(iso: string): string {
  const date = new Date(iso);

  if (Number.isNaN(date.getTime())) return "—";

  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
  }).format(date);
}

export function formatDelta(value: number): string {
  if (value === 0) return "±0";
  return value > 0 ? `+${value}` : `${value}`;
}

export function gapImpactTone(impact: MissingGap["impact"]): string {
  if (impact === "high") return "text-danger-strong border-danger/40";
  if (impact === "medium") return "text-warning-strong border-warning/40";
  return "text-muted border-hairline";
}

export function retryCopy(seconds?: number): string | null {
  if (!seconds || seconds <= 0) return null;

  const minutes = Math.ceil(seconds / 60);
  return minutes <= 1 ? "Try again in about a minute." : `Try again in about ${minutes} minutes.`;
}
