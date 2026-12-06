import {
  analysisPayloadSchema,
  type ParsedAnalysisPayload,
} from "./schema";
import { computeDeterministic } from "./deterministic";
import { extractResume } from "./extract";
import { generateAnalysis } from "./gemini";
import { logEvent } from "./log";
import {
  computeScore,
  normalizeSkillDistribution,
} from "./scoring";
import type {
  AnalyzeInput,
  AnalyzeResponse,
  AnalysisPayload,
  DeterministicTelemetry,
} from "./types";

function normalizeAnalysis(
  payload: ParsedAnalysisPayload,
): AnalysisPayload {
  return {
    ...payload,
    skillDistribution: normalizeSkillDistribution(payload.skillDistribution),
  };
}

export type AnalysisResult = {
  response: AnalyzeResponse;
  deterministic: DeterministicTelemetry;
};

export async function analyzeResume(
  input: AnalyzeInput,
): Promise<AnalyzeResponse> {
  const extracted = await extractResume(input);
  const deterministic = computeDeterministic({
    text: extracted.text,
    pageCount: extracted.pageCount,
    jobDescription: input.jobDescription,
  });

  const rawAnalysis = await generateAnalysis({
    input,
    extracted,
    deterministic,
  });

  const parsed = analysisPayloadSchema.parse(rawAnalysis);
  const analysis = normalizeAnalysis(parsed);
  const score = computeScore(analysis.rubricScores, {
    hasJobDescription: input.jobDescription.trim().length > 0,
    deterministic,
  });

  logEvent("analysis_completed", {
    fileType: extracted.fileType,
    pageCount: extracted.pageCount,
    wordCount: deterministic.wordCount,
    hasJobDescription: input.jobDescription.trim().length > 0,
    score,
  });

  return {
    meta: {
      role: input.role,
      experience: input.experience,
      domain: input.domain,
      targetCompany: input.targetCompany,
      hasJobDescription: input.jobDescription.trim().length > 0,
      fileName: input.file.fileName,
      fileType: extracted.fileType,
      analyzedAt: new Date().toISOString(),
      cached: false,
    },
    deterministic,
    analysis,
    score,
  };
}
