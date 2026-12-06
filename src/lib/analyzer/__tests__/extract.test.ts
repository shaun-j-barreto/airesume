import { describe, expect, it } from "vitest";
import { detectFileType } from "@/lib/analyzer/extract";
import { UnsupportedFileTypeError } from "@/lib/analyzer/errors";
import { DOCX_MIME, PDF_MIME } from "@/lib/constants";

const encoder = new TextEncoder();

function ascii(value: string): Uint8Array {
  return encoder.encode(value);
}

function concat(...parts: Uint8Array[]): Uint8Array {
  const total = parts.reduce((sum, part) => sum + part.length, 0);
  const merged = new Uint8Array(total);
  let offset = 0;
  for (const part of parts) {
    merged.set(part, offset);
    offset += part.length;
  }
  return merged;
}

describe("file type detection", () => {
  it("accepts a PDF magic header", () => {
    expect(detectFileType(ascii("%PDF-1.7\nbody"), PDF_MIME)).toBe("pdf");
  });

  it("rejects a PDF declared with the wrong contents", () => {
    expect(() => detectFileType(ascii("not a pdf"), PDF_MIME)).toThrow(
      UnsupportedFileTypeError,
    );
  });

  it("accepts a DOCX zip containing word/document.xml", () => {
    const bytes = concat(
      new Uint8Array([0x50, 0x4b, 0x03, 0x04]),
      ascii("word/document.xml"),
    );
    expect(detectFileType(bytes, DOCX_MIME)).toBe("docx");
  });

  it("rejects a zip that is not a DOCX", () => {
    const bytes = concat(
      new Uint8Array([0x50, 0x4b, 0x03, 0x04]),
      ascii("word/other.xml"),
    );
    expect(() => detectFileType(bytes, DOCX_MIME)).toThrow(
      UnsupportedFileTypeError,
    );
  });

  it("rejects unsupported MIME types", () => {
    expect(() =>
      detectFileType(ascii("%PDF-1.7"), "text/plain"),
    ).toThrow(UnsupportedFileTypeError);
  });
});
