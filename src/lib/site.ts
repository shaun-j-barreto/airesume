export const SITE_NAME = "Shortlist";

export const SITE_DESCRIPTION =
  "A deterministic ATS audit plus a multimodal read of your resume. Every strength, gap, and rewrite is evidence-quoted from your document. PDF and DOCX.";

export function resolveSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL;

  if (configured) {
    try {
      return new URL(configured).origin;
    } catch {
      // Fall through to platform defaults when the env value is malformed.
    }
  }

  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }

  return "http://localhost:3000";
}
