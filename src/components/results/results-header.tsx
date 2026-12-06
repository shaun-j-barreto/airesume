import Link from "next/link";
import { AnalyzeResumeButton } from "@/components/ui/resumeModal/analyze-resume-button";

export function ResultsHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-hairline bg-canvas/95 backdrop-blur-sm print:hidden">
      <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between gap-6 px-5 md:px-8">
        <Link
          href="/"
          className="flex items-center gap-3"
          aria-label="Shortlist home"
        >
          <span className="h-2.5 w-2.5 bg-accent" aria-hidden />
          <span className="font-display text-2xl leading-none tracking-tight">
            Shortlist
          </span>
          <span className="hidden border-l border-hairline pl-3 font-mono text-[9px] uppercase tracking-[0.18em] text-muted sm:inline">
            Readout
          </span>
        </Link>

        <div className="flex items-center gap-4">
          <Link
            href="/#method"
            className="hidden font-mono text-[10px] uppercase tracking-[0.16em] text-muted transition-colors hover:text-ink sm:inline"
          >
            How it works
          </Link>
          <AnalyzeResumeButton variant="compact" />
        </div>
      </div>
    </header>
  );
}
