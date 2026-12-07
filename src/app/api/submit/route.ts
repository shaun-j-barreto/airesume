import { NextResponse } from "next/server";
import {
  analysisCache,
  getClientKey,
  hashAnalysisKey,
  rateLimiter,
} from "@/lib/analyzer/cache";
import { AppError } from "@/lib/analyzer/errors";
import { parseAnalyzeRequest } from "@/lib/analyzer/extract";
import { analyzeResume } from "@/lib/analyzer";
import { logEvent } from "@/lib/analyzer/log";
import type { ApiErrorBody, AnalyzeResponse } from "@/lib/analyzer/types";

export const runtime = "nodejs";
export const maxDuration = 60;

function jsonError(
  status: number,
  body: ApiErrorBody,
  headers?: Record<string, string>,
): NextResponse<ApiErrorBody> {
  return NextResponse.json(body, { status, headers });
}

function getErrorName(error: unknown): string {
  return error instanceof Error ? error.name : "UnknownError";
}

export async function POST(request: Request): Promise<NextResponse> {
  const clientKey = getClientKey(request);
  const limit = rateLimiter.check(clientKey);

  if (!limit.allowed) {
    logEvent("rate_limited", { retryAfterSeconds: limit.retryAfterSeconds });
    return jsonError(
      429,
      {
        error: "Too many analyses. Please wait a few minutes and retry.",
        code: "RATE_LIMITED",
        retryAfter: limit.retryAfterSeconds,
      },
      { "Retry-After": String(limit.retryAfterSeconds) },
    );
  }

  let formData: FormData;

  try {
    formData = await request.formData();
  } catch {
    return jsonError(400, {
      error: "The request body could not be read. Submit the form again.",
      code: "VALIDATION_ERROR",
    });
  }

  try {
    const input = await parseAnalyzeRequest(formData);
    const cacheKey = hashAnalysisKey(input);
    const cached = analysisCache.get(cacheKey);

    if (cached) {
      logEvent("analysis_cache_hit", { fileType: cached.meta.fileType });
      const response: AnalyzeResponse = {
        ...cached,
        meta: { ...cached.meta, cached: true },
      };
      return NextResponse.json(response, {
        headers: { "X-Cache": "HIT" },
      });
    }

    const response = await analyzeResume(input);
    analysisCache.set(cacheKey, response);

    return NextResponse.json(response, {
      headers: { "X-Cache": "MISS" },
    });
  } catch (error) {
    if (error instanceof AppError) {
      logEvent("analysis_rejected", {
        code: error.code,
        status: error.status,
      });
      return jsonError(
        error.status,
        {
          error: error.message,
          code: error.code,
          details: error.details,
          retryAfter: error.retryAfter,
        },
        error.retryAfter
          ? { "Retry-After": String(error.retryAfter) }
          : undefined,
      );
    }

    logEvent("analysis_failed", { errorName: getErrorName(error) });
    return jsonError(500, {
      error: "Something went wrong while analyzing this resume. Please retry.",
      code: "INTERNAL_ERROR",
    });
  }
}
