# Shortlist

A stateless resume diagnostic. Upload a text-based PDF or DOCX with target role metadata and get a deterministic ATS audit plus a multimodal read of the document itself. Every strength, gap, and rewrite is tied to a verbatim line from the resume; missing metrics stay bracketed instead of being invented.

Live surface: landing page (`/`), analysis dialog, and the readout dashboard (`/results`).

## Stack

- Next.js 15.3 App Router with React 19 and TypeScript (strict)
- Tailwind CSS v4 (tokens in `src/app/globals.css`, no legacy config)
- Motion 12 (`motion/react`) and `lucide-react`
- Recharts 3, lazy-loaded for the profile distribution chart
- Zod schemas shared by validation and score contracts
- `@google/genai` with Gemini 3 Flash (`GEMINI_MODEL` overrides the default)
- PDF extraction with `unpdf`; DOCX extraction with `mammoth`

## Local development

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck
npm run lint
npm test
npm run build
```

`GEMINI_API_KEY` must be set (for example in `.env`). Never commit or print it. `GEMINI_MODEL` is optional and defaults to `gemini-3-flash-preview`.

## How an analysis runs

1. **Validate & extract** — MIME and magic-byte checks, then PDF text extraction or DOCX text plus headings. Image-only PDFs are rejected before any model call.
2. **Deterministic telemetry** — words, pages, bullets, contacts, sections, quantification rate, weak verbs, repeated starters, and JD token overlap are computed in code.
3. **Multimodal read** — the PDF is sent inline alongside the extracted text; DOCX is sent as text plus headings. The model returns structured JSON against a simplified schema.
4. **Verify & score** — the response is parsed by a strict Zod contract. Quotes must be verbatim substrings, invented numbers are rejected, and one corrective retry is allowed. The weighted total and ATS caps are applied server-side; the model never supplies the final total.

## Privacy and storage

- Uploaded files are processed in memory and never persisted by the application.
- Operational logs contain event metadata only — never file names, resume text, job descriptions, or model output.
- The browser keeps the last five reports in `localStorage`. Stored reports exclude the uploaded file name, file bytes, and extracted resume text; they keep the derived report, including evidence quotes.
- History can be removed per report or cleared entirely. There is no account or server-side history.
- An in-memory LRU cache (50 entries, 30 minutes) and a per-IP sliding-window rate limit (10 requests per 15 minutes) are per server instance and best-effort.

## Project map

```
src/app/                  routes, metadata, robots/sitemap/manifest, error + 404
src/app/api/submit/       validated analysis endpoint (maxDuration = 60)
src/components/landing/   server-rendered landing sections + focused client islands
src/components/results/   readout dashboard, history, compare, empty/error states
src/components/ui/        accessible dialog, upload dropzone, result panels
src/context/              browser report state machine
src/lib/analyzer/         extraction, deterministic telemetry, schema, Gemini, scoring, cache
src/lib/client/           storage, sample fixture, typed submit helper, formatting
```

## Deployment notes

- Vercel limits request bodies to about 4.5 MB, while the app allows 5 MB. Oversized uploads can be rejected before the route runs.
- The in-memory cache and rate limiter do not span serverless instances; treat them as best-effort.
- `metadataBase` resolves from `NEXT_PUBLIC_SITE_URL`, then `VERCEL_PROJECT_PRODUCTION_URL`, then `http://localhost:3000`.
- Security headers are configured in `next.config.ts`.
