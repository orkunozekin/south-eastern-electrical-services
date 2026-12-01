import { GoogleAnalytics } from "@next/third-parties/google";

import { googleAnalyticsId } from "@/lib/analytics";

export function SiteAnalytics() {
  const gaId = googleAnalyticsId(
    process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID,
    process.env.NODE_ENV,
    process.env.VERCEL_ENV,
  );
  if (!gaId) return null;

  return <GoogleAnalytics gaId={gaId} />;
}
