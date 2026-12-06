import { ArrowDownRight } from "lucide-react";
import { cn } from "@/lib/utils";

type SampleAuditButtonProps = {
  variant?: "default" | "inverse";
  className?: string;
  label?: string;
};

export function SampleAuditButton({
  variant = "default",
  className,
  label = "See a specimen",
}: SampleAuditButtonProps) {
  return (
    <a
      href="#specimens"
      className={cn(
        "inline-flex h-12 items-center justify-center gap-3 border px-6 text-sm font-semibold transition-colors duration-150",
        variant === "default"
          ? "border-hairline bg-surface text-ink hover:border-ink"
          : "border-white/30 text-white hover:bg-white hover:text-ink",
        className,
      )}
    >
      <span>{label}</span>
      <ArrowDownRight className="h-4 w-4" strokeWidth={1.75} aria-hidden />
    </a>
  );
}
