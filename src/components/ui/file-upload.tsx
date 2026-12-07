"use client";

import { useCallback, useState } from "react";
import { useDropzone, type FileRejection } from "react-dropzone";
import { FileText, UploadCloud, X } from "lucide-react";
import {
  DOCX_MIME,
  MAX_FILE_SIZE_BYTES,
  MAX_FILE_SIZE_MB,
  PDF_MIME,
} from "@/lib/constants";
import { cn } from "@/lib/utils";

type FileUploadProps = {
  onChange?: (files: File[]) => void;
  onError?: (message: string | null) => void;
  disabled?: boolean;
  className?: string;
};

function rejectionMessage(rejections: FileRejection[]): string {
  const code = rejections[0]?.errors[0]?.code;
  if (code === "file-too-large") {
    return `That file is larger than ${MAX_FILE_SIZE_MB} MB.`;
  }
  if (code === "too-many-files") return "Upload exactly one resume.";
  return "Upload a text-based PDF or DOCX file.";
}

export function FileUpload({
  onChange,
  onError,
  disabled = false,
  className,
}: FileUploadProps) {
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);

  const onDrop = useCallback(
    (acceptedFiles: File[], rejections: FileRejection[]) => {
      if (rejections.length > 0) {
        const message = rejectionMessage(rejections);
        setError(message);
        onError?.(message);
        return;
      }

      const next = acceptedFiles[0] ?? null;
      setFile(next);
      setError(null);
      onError?.(null);
      onChange?.(next ? [next] : []);
    },
    [onChange, onError],
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      [PDF_MIME]: [".pdf"],
      [DOCX_MIME]: [".docx"],
    },
    maxSize: MAX_FILE_SIZE_BYTES,
    multiple: false,
    disabled,
    noClick: file !== null,
    noDrag: file !== null,
  });

  function removeFile() {
    setFile(null);
    setError(null);
    onError?.(null);
    onChange?.([]);
  }

  return (
    <div className={className}>
      <div
        {...getRootProps({
          ...(file ? {} : { role: "button" as const }),
          "aria-label": file
            ? undefined
            : "Upload your resume. PDF or DOCX, up to 5 MB.",
          className: cn(
            "group relative flex min-h-[168px] w-full cursor-pointer flex-col items-center justify-center border border-dashed border-hairline bg-canvas/40 px-6 py-8 text-center transition-colors",
            isDragActive && "border-accent bg-accent/5",
            disabled && "cursor-not-allowed opacity-60",
            file && "cursor-default",
          ),
        })}
      >
        <input {...getInputProps()} />

        {file ? (
          <div className="flex w-full items-center gap-4 border border-hairline bg-surface p-4 text-left">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-hairline bg-canvas">
              <FileText className="h-4 w-4 text-ink" aria-hidden />
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-ink">
                {file.name}
              </p>
              <p className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
                {file.type === DOCX_MIME ? "DOCX" : "PDF"} ·{" "}
                {(file.size / (1024 * 1024)).toFixed(2)} MB
              </p>
            </div>
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                removeFile();
              }}
              aria-label="Remove file"
              className="flex h-8 w-8 shrink-0 items-center justify-center border border-hairline text-muted transition-colors hover:border-ink hover:text-ink"
            >
              <X className="h-4 w-4" aria-hidden />
            </button>
          </div>
        ) : (
          <>
            <span className="flex h-10 w-10 items-center justify-center border border-hairline bg-surface">
              <UploadCloud
                className={cn(
                  "h-4 w-4",
                  isDragActive ? "text-accent-strong" : "text-ink",
                )}
                aria-hidden
              />
            </span>
            <p className="mt-4 text-sm font-medium text-ink">
              {isDragActive ? "Drop the file" : "Drop your resume or browse"}
            </p>
            <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
              PDF or DOCX · up to {MAX_FILE_SIZE_MB} MB
            </p>
            <p className="mt-3 text-[11px] text-muted">
              Text-based files only. Scanned PDFs cannot be verified.
            </p>
          </>
        )}
      </div>

      <p
        role={error ? "alert" : undefined}
        className={cn(
          "mt-2 min-h-4 text-[11px] text-danger-strong",
          !error && "invisible",
        )}
      >
        {error ?? "No file selected."}
      </p>
    </div>
  );
}
