import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  index: string;
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  className?: string;
};

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-6 border-t border-ink pt-5 md:flex-row md:items-end md:justify-between",
        className,
      )}
    >
      <div>
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
          {index} / {eyebrow}
        </p>
        <h2 className="mt-3 max-w-3xl font-display text-4xl leading-[0.95] tracking-tight text-ink md:text-6xl">
          {title}
        </h2>
      </div>
      {description ? (
        <p className="max-w-sm text-sm leading-relaxed text-muted md:text-right">
          {description}
        </p>
      ) : null}
    </div>
  );
}
