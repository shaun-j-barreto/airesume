type LogValue = string | number | boolean | null | undefined;

export function logEvent(
  event: string,
  metadata: Record<string, LogValue> = {},
): void {
  if (process.env.NODE_ENV === "test") return;

  const payload: Record<string, string | number | boolean | null> = { event };
  for (const [key, value] of Object.entries(metadata)) {
    if (value === undefined) continue;
    payload[key] = value;
  }

  console.info(JSON.stringify(payload));
}
