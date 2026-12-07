"use client";

import { useEffect } from "react";
import { useModal } from "@/components/ui/resumeModal/animated-modal";

const EDITABLE_SELECTOR =
  "input, textarea, select, [contenteditable='true'], [role='textbox']";

export function KeyboardShortcuts() {
  const { open, setOpen } = useModal();

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (open || event.defaultPrevented) return;
      if (event.metaKey || event.ctrlKey || event.altKey || event.isComposing) {
        return;
      }
      if (event.key.toLowerCase() !== "a") return;

      const target = event.target;
      if (target instanceof HTMLElement && target.closest(EDITABLE_SELECTOR)) {
        return;
      }

      event.preventDefault();
      setOpen(true);
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, setOpen]);

  return (
    <span className="inline-flex items-center gap-2">
      <span>Press</span>
      <kbd className="inline-flex h-5 min-w-5 items-center justify-center border border-hairline bg-surface px-1 font-mono text-[10px] text-ink">
        A
      </kbd>
      <span>to analyze</span>
    </span>
  );
}
