const MEASUREMENT_ID_PATTERN = /^G-[A-Z0-9]+$/;

/**
 * Returns the GA4 measurement ID when analytics should load, or null.
 * Analytics only runs on production deployments so local development and
 * Vercel previews don't pollute the agency's reports.
 */
export function googleAnalyticsId(
  measurementId: string | undefined,
  nodeEnv: string | undefined,
  vercelEnv: string | undefined,
): string | null {
  if (nodeEnv !== "production") return null;
  if (vercelEnv !== undefined && vercelEnv !== "production") return null;

  const id = measurementId?.trim();
  if (!id || !MEASUREMENT_ID_PATTERN.test(id)) return null;
  return id;
}
