"use client";

import { sendGAEvent } from "@next/third-parties/google";

type AnalyticsValue = string | number | boolean;

/** Send only non-identifying interaction context to the configured analytics. */
export function trackEvent(
  name: string,
  parameters: Record<string, AnalyticsValue> = {},
) {
  if (typeof window === "undefined") return;

  window.neksora?.("track", name, parameters);
  if (window.dataLayer) sendGAEvent("event", name, parameters);
}
